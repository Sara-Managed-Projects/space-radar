#!/usr/bin/env python3
"""The crawlable pages that answer a question people type, built at deploy time (scripts/build_seo.py calls this).

    /o/international-space-station.html + /iss/index.html   Where is the ISS right now?
    /starlink/index.html, /satellites/index.html            Starlink tonight; the live satellite map
    /planets-tonight/index.html                             Which planets tonight, and from your place
    /today/index.html                                       Today in space: this day's event, the Earth and the sky (forge #546)
    /events/index.html and /events/<id>.html                dated sky events (registry/sky-events.yaml)
    /about/, /sources/, /accuracy/                          the trust pages, from the registries
    /teachers/index.html                                    for the classroom
    /first-pull-request/index.html                          for a first contribution
    /moon-phases-tides-orbits/index.html                    the Lab simulators for moon phases, tides and orbits
    /sky-photo/index.html                                   name the stars in your own photo (scripts/seo_skyphoto.py)
    /support/index.html                                     where money for the project goes (only once registry/support.yaml names the fund)
    /o/<system>.html                                        the 40 star systems (scripts/seo_systems.py)
    /o/<family>-satellites.html                             OneWeb, Kuiper, GPS ... (scripts/seo_families.py, internal #110)

THE RULE OF EVERY PAGE HERE. The static HTML already answers: the question is the H1 (or the first
sentence), the answer is a sentence, and a number that depends on the moment is either a DATED number
("saved 8 October 2026") or absent. The browser then replaces the numbers that can be worked out for
the visitor (site/js/pages/live.js, `[data-slot]` elements): a crawler, a no-script reader and a link
preview see the dated sentence; a visitor sees today's. NOTHING is a live number computed at build
time without its date beside it. Where the page models something, it says measured, computed or
imagined (docs/DESIGN_PRINCIPLES.md section 1); an exoplanet's picture is "an artist's impression".

NOT IN GIT, NOT IN site/. Like the object pages (scripts/build_seo.py): the pages are rebuilt from
the registries on every deploy and uploaded beside the app; scripts/deploy.sh syncs each directory
this file reports in `pages-dirs.txt`. Copy lives in this file and in templates/, which is where
scripts/check_copy.py lets visitor-facing sentences be (it holds site/js/ui/); the sentences the
BROWSER writes are in site/js/pages/live.js.

Run alone for a look: python3 scripts/seo_pages.py --out DIR   (build_seo.py is the usual door).
"""

from __future__ import annotations

import datetime as dt
import functools
import html as html_lib
import json
from html import unescape as html_unescape
import re
import shutil
import subprocess
import sys
from pathlib import Path
from urllib.parse import quote_plus

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
import seo_calendar  # noqa: E402  (the .ics files of the event pages: scripts/seo_calendar.py)
import seo_read  # noqa: E402  (the long reads: scripts/seo_read.py)
import seo_systems  # noqa: E402
# b200-f1-find: begin -- the country pages, /country/<iso>/ (forge #152)
import seo_countries  # noqa: E402
# b200-f1-find: end
# b200-f6-learn: begin (print) -- the paper models' page, /print/, and its PDFs (forge #161)
import seo_print  # noqa: E402
# b200-f6-learn: end
# b200-f9-reach: begin -- /assets/, /creators/ and five comparisons (forge #165, #166, #168)
import seo_reach  # noqa: E402
# b200-f9-reach: end
import seo_ops  # noqa: E402  (research train "ops": /state-of-space/ and /close-calls/, forge #558 #561)
import seo_skyphoto  # noqa: E402  (/sky-photo/, name the stars in your photo: forge #572)
import seo_families  # noqa: E402  (the big satellite families, /o/<family>-satellites.html: internal #110)
from seo_common import (ACCOUNTS, ACCURACY_FORM, CLASSROOM_FORM, GITHUB, ON_GITHUB, ROOT, Ctx, Page, esc, footer_nav,  # noqa: E402
                        make_ctx, place_picker, render, url_of, webpage)
from seo_share import Spec  # noqa: E402
from seo_subscribe import subscribe_form  # noqa: E402  (the kit's subscribe form: the footer's, and a card on /about/ and /teachers/)
from support import support_url  # noqa: E402  (registry/support.yaml: "" draws no money link anywhere)
from seo_common import grouped as _grouped  # noqa: E402
import count_facts  # noqa: E402  (how many sources and feeds: ONE rule, count_facts.source_counts)

REG = ROOT / "registry"
MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
# The place a build states "tonight" for: one reference city, named on the page (a crawler has no place).
REFERENCE_PLACE = {"name": "London", "latDeg": 51.5074, "lonDeg": -0.1278}
SUFFIX = " | Space Radar"


def yml(name: str) -> dict:
    return yaml.safe_load((REG / name).read_text(encoding="utf-8")) or {}


def date_words(d: str | dt.date) -> str:
    d = dt.date.fromisoformat(str(d)[:10])
    return f"{d.day} {MONTHS[d.month - 1]} {d.year}"


def instant_words(iso: str) -> str:
    # ROUNDED to the minute, not cut (review 2026-11-16): the 2 August 2027 eclipse is greatest at 10:06:37 UT, which
    # is 10:07 and was printed 10:06; NASA's table (10:07:49 TD) rounds the same way.
    d = dt.datetime.fromisoformat(iso.replace("Z", "+00:00")) + dt.timedelta(seconds=30)
    return f"{d.day} {MONTHS[d.month - 1]} {d.year}, {d:%H:%M} UT"


def groups(n: float) -> str:
    return _grouped(n)   # one grouping for every page: seo_common.grouped says which and why


def title_with_site(short: str) -> str:
    return short + SUFFIX if len(short + SUFFIX) <= 60 else short


def jdefault(o):
    if isinstance(o, dt.datetime):
        return o.astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    if isinstance(o, dt.date):
        return o.isoformat()
    raise TypeError(type(o))


def node_json(cmd: str, payload: dict) -> dict:
    node = shutil.which("node")
    if not node:
        raise SystemExit("seo_pages: needs Node 22 on PATH; the dated pages' astronomy is JavaScript (Astronomy Engine)")
    run = subprocess.run([node, str(ROOT / "scripts" / "seo_facts.mjs"), cmd], input=json.dumps(payload, default=jdefault),
                         capture_output=True, text=True, cwd=ROOT)
    if run.returncode != 0:
        raise SystemExit(f"seo_pages: scripts/seo_facts.mjs {cmd} failed:\n{run.stderr}")
    return json.loads(run.stdout)


@functools.lru_cache(maxsize=1)
def _sky_events() -> tuple:
    return tuple(_sky_events_uncached())


def sky_events() -> list[dict]:
    """The rows with their computed facts, worked out once per build (the pages and the calendar files share them)."""
    return list(_sky_events())


def _sky_events_uncached() -> list[dict]:
    """registry rows joined to what the maths says about each."""
    doc = yml("sky-events.yaml")
    rows = doc["events"]
    facts = {f["id"]: f for f in node_json("events", {"events": rows})["events"]}
    return [{**r, "facts": facts[r["id"]], "checked_on": doc["checked_on"]} for r in rows]


# --- the saved copies' numbers ---------------------------------------------------------------------------

def satellite_counts(snapshot_index: dict | None) -> dict:
    """The counts and the day they were read: the harvester's index when the build has it, else registry/seo-facts.yaml."""
    fb = yml("seo-facts.yaml")["satellite_counts"]
    out = {"starlink": fb["starlink_objects"], "active": fb["active_objects"], "date": str(fb["as_of"]), "source": fb["source"], "from": "registry"}
    snaps = (snapshot_index or {}).get("snapshots") or {}
    s, a = snaps.get("celestrak-supplemental-starlink"), snaps.get("celestrak-active")
    if s and a and s.get("items") and a.get("items") and s.get("fetched_at") and a.get("fetched_at"):
        out.update(starlink=s["items"], active=a["items"], date=min(s["fetched_at"], a["fetched_at"])[:10],
                   source="CelesTrak's active catalogue and Starlink supplemental file, as saved by this site's harvester", **{"from": "index"})
    return out


def rounded_thousands(n: int) -> str:
    return f"about {groups(round(n / 1000) * 1000)}"


# --- the ISS ----------------------------------------------------------------------------------------------

ISS_SLUG = "international-space-station"


def iss_pages(p: dict, host: str, counts: dict, snapshot_index: dict | None) -> list[Page]:
    saved = ((snapshot_index or {}).get("snapshots") or {}).get("celestrak-stations") or {}
    saved_day = date_words(saved["fetched_at"][:10]) if saved.get("fetched_at") else ""
    title = "Where is the ISS right now? Live 3D tracker" + SUFFIX
    h1 = "Where is the International Space Station right now?"
    static_answer = ("The International Space Station is about 400 km above the Earth, going once round it every 93 minutes at about "
                     "27 600 km/h, somewhere between 51.6° north and 51.6° south of the equator. Your browser works out the exact spot "
                     "the moment this page opens"
                     + (f", from orbital elements saved on {saved_day}" if saved_day else ", from the orbital elements this site saves from CelesTrak")
                     + ".")
    description = ("Where the International Space Station is right now, over which sea or country, how fast it moves, "
                   "who is aboard and when it passes you, on a live 3D map.")
    facts = "".join(f'<div><dt>{esc(f["label"])}</dt><dd>{esc(f["value"])}</dd></div>' for f in p["facts"])
    body = (
        '<p class="eyebrow"><span class="dot" style="background:#F2F4F7"></span>Space station</p>\n'
        f"<h1>{esc(h1)}</h1>\n"
        f'<p class="lead" data-slot="iss-sentence">{esc(static_answer)}</p>\n'
        '<div class="cta"><a class="btn btn--map" href="../#at=sat-25544">See it live in 3D</a>'
        '<p>Opens the map on the station, following it as it moves.</p></div>\n'
        '<div data-slot="iss-live" hidden>\n<h2>Where it is now</h2>\n<dl>'
        '<div><dt>Latitude</dt><dd data-slot="iss-lat">—</dd></div><div><dt>Longitude</dt><dd data-slot="iss-lon">—</dd></div>'
        '<div><dt>Over</dt><dd data-slot="iss-over">—</dd></div><div><dt>Height</dt><dd data-slot="iss-alt">—</dd></div>'
        '<div><dt>Speed</dt><dd data-slot="iss-speed">—</dd></div><div><dt>People aboard</dt><dd data-slot="iss-crew">—</dd></div></dl>\n'
        '<p class="dim" data-slot="iss-age"></p>\n</div>\n'
        "<h2>When you can see it from your place</h2>\n"
        + place_picker()
        + '<p data-slot="iss-pass">Choose a city to see when the station next passes it. With scripts off, the map\'s Tonight view '
          'does the same from the place you set there.</p>\n'
        '<p class="dim">A pass counts as visible here when the station is more than 10° above the horizon, in sunlight, '
        'while the Sun is more than 6° below it: the same rule the app uses for every satellite.</p>\n'
        "<h2>How to see the ISS</h2>\n"
        "<p>It looks like a very bright, steady white star that crosses the sky in two to six minutes, faster than a plane and with no "
        "blinking lights. At its best it outshines every star and rivals Venus. You need no telescope.</p>\n"
        "<p>You can see it only while the sky where you stand is dark and the station, 400 km up, is still in sunlight: "
        "in the two hours after dusk or before dawn. In the middle of the night it is in the Earth's shadow, and at noon the sky is too bright. "
        "Passes repeat for a few days and then stop for a few, as its orbit and the Earth's turning drift apart.</p>\n"
        '<p><a href="../#trip=journey-to-the-station">Take the trip from your ground to the station</a> · '
        '<a href="../#trip=people-in-space">Where people are living in space</a></p>\n'
        '<div class="callout callout--note"><p><strong>Measured or computed?</strong> The orbital elements are published by CelesTrak from tracking '
        "and saved by this site; the position shown is computed from them (a model called SGP4). The older the elements, the less the position "
        "can be trusted: a few days is minutes of travel for a station that moves 7.7 km every second. The page says how old they are.</p></div>\n"
        + (f"<h2>Key facts</h2>\n<dl>{facts}</dl>\n" if facts else "")
        + '<h2>See also</h2>\n<ul class="tagcloud"><li><a href="hubble-space-telescope.html">Hubble Space Telescope</a></li>'
        '<li><a href="tiangong-space-station.html">Tiangong space station</a></li>'
        '<li><a href="../satellites/index.html">Live satellite map</a></li><li><a href="../starlink/index.html">Starlink tonight</a></li></ul>\n'
    )
    foot = (f'<p>{esc(p.get("sources") or "")} · People aboard: Launch Library (The Space Devs), read when the page opens. '
            "This page's numbers are worked out in your browser and are not live measurements.</p>\n")
    url = url_of(host, f"o/{ISS_SLUG}.html")

    def make(path: str, alias: bool) -> Page:
        page = Page(path=path, title=title, description=description, body=body, foot=foot, live="iss", og_title="Where is the ISS right now?",
                    kind="alias" if alias else "object", in_sitemap=not alias, canonical=url if alias else "")
        sw = {"@type": "SoftwareApplication", "@id": f"{host}/#app-iss", "name": "Space Radar", "applicationCategory": "EducationalApplication",
              "operatingSystem": "Any, in a web browser", "url": f"{host}/", "isAccessibleForFree": True,
              "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
              "description": "A free live 3D map of space in a browser: the space station, satellites, planets and stars, each at its real position."}
        iss = {"@type": "Thing", "@id": f"{url}#thing", "name": p["name"], "description": static_answer, "url": url}
        if p.get("sameAs"):
            iss["sameAs"] = p["sameAs"]
        page.jsonld = [webpage(host, Page(path=f"o/{ISS_SLUG}.html", title=title, description=description, body=""), [(p["name"], "")],
                               extra={"about": {"@id": f"{url}#thing"}, "mainEntity": {"@id": f"{host}/#app-iss"}}), sw, iss]
        page.share = Spec(key=f"o/{ISS_SLUG}", name="Where is the ISS right now?", number="400 km up, 27 600 km/h", caption="Space station",
                          kind="plain", colour="#F2F4F7", alt="The International Space Station as a bright dot on rings, captioned Where is the ISS right now?")
        return page

    return [make(f"o/{ISS_SLUG}.html", False), make("iss/index.html", True)]


# --- Starlink and the hub -------------------------------------------------------------------------------

# Where a link from this page into the map was placed (`?from=`): the CloudFront log can count each
# placement once logging is on. Only links INTO the app carry one; a link to another crawlable page
# stays plain, so a crawler never sees two addresses for one page.
STARLINK_FROM = {"cta": "starlink-page-map", "trip": "starlink-page-trip", "launches": "starlink-page-launches"}


def starlink_page(host: str, counts: dict, slugs: set, today: str | None = None) -> Page:
    short = "How to see Starlink satellites tonight, on a live map"
    n = counts["starlink"]
    day = date_words(counts["date"])
    built = date_words(today or dt.date.today().isoformat())
    f = STARLINK_FROM
    desc = "How to see Starlink satellites tonight: when a train is visible after a launch, the next Starlink launches, and a live 3D map of every satellite."
    body = (
        '<p class="eyebrow"><span class="dot" style="background:#9ec3ff"></span>Satellites</p>\n'
        "<h1>How can I see Starlink satellites tonight?</h1>\n"
        f'<p class="eyebrow">Tonight is <span data-slot="tonight-date">{esc(built)}</span>.</p>\n'
        '<p class="lead">A Starlink train is a line of satellites, launched together, that can be seen as a string of bright dots moving across '
        "the sky in the first days after a launch, before they spread out and climb to their working height.</p>\n"
        f'<p>Our saved element sets hold <strong><span data-slot="count-starlink">{groups(n)}</span> Starlink objects</strong> '
        f'(CelesTrak\'s supplemental file, saved <span data-slot="count-starlink-date">{esc(day)}</span>). That is every Starlink satellite they list, '
        "in orbit or on its way up, not the number you can see tonight: from one place on a clear night it is the few dozen in a fresh train, or none.</p>\n"
        f'<div class="cta"><a class="btn btn--map" href="../?from={f["cta"]}#at=starlink">Open the Starlink satellites on the map</a>'
        '<p>The map flies to a Starlink satellite and turns its layer on.</p></div>\n'
        f'<p><a href="../?from={f["trip"]}#trip=tonight-from-your-street">Your sky tonight</a>: the trip that starts from your own street and names what is worth looking for.</p>\n'
        "<h2>The next Starlink launches</h2>\n"
        "<p>A train is brightest in the first nights after its launch. The next Starlink launches, from Launch Library's schedule as saved by this site:</p>\n"
        '<ul class="tagcloud" data-slot="starlink-launches"><li>The list is read from the saved schedule when the page opens; '
        f'with scripts off, the <a href="../?from={f["launches"]}#at=starlink">map</a> shows every planned launch.</li></ul>\n'
        '<p data-slot="starlink-launches-date" hidden></p>\n'
        "<h2>How a train forms</h2>\n"
        "<p>A Falcon 9 rocket releases dozens of Starlink satellites at once, in a low orbit, all within a few minutes and a few kilometres of "
        "each other. For days afterwards they keep nearly the same orbit, so they pass over you one after another, like beads on a string. "
        "Each then fires its own thruster to climb to about 550 km, and the orbits drift apart: the line stretches, fades and is gone in "
        "a few weeks. The map's \"fresh Starlink trains\" layer shows the satellites of launches under ten days old, grouped by launch.</p>\n"
        "<h2>When a train can be seen</h2>\n"
        "<p>Only in the hours after dusk or before dawn, when the sky is dark where you are and the satellites, hundreds of kilometres up, are still lit by the Sun. "
        "Which night depends on the launch and on where you are, so this page prints no viewing timetable that would be wrong by tomorrow; "
        "the map computes where each satellite is for the instant on its clock and for your place.</p>\n"
        '<div class="callout callout--note"><p><strong>Measured or computed?</strong> The orbital elements are SpaceX\'s own, republished by CelesTrak, and are measurements. '
        "The positions are computed from them (SGP4) and get worse the older the elements are; the map says how old they are on every card. "
        "The number above is a count of objects listed, read on the date given.</p></div>\n"
        '<h2>More</h2>\n<ul class="tagcloud"><li><a href="../satellites/index.html">Live satellite map</a></li>'
        '<li><a href="../o/international-space-station.html">Where is the ISS?</a></li>'
        + '<li><a href="../t/satellites-and-junk.html">Trip: satellites and space junk</a></li></ul>\n')
    foot = (f"<p>Source: {esc(counts['source'])}, read {esc(day)}. Launches: Launch Library (The Space Devs), from this site's saved copy. "
            "The browser replaces this count with the one in the saved copy when the page opens. "
            "CelesTrak asks for one download of a file per update, so this page never fetches it itself.</p>\n")
    page = Page(path="starlink/index.html", title=short, description=desc, body=body, foot=foot, live="starlink", og_title=short)
    page.jsonld = [webpage(host, page, [("Starlink satellites tonight", "")], extra={"about": {"@type": "Thing", "name": "Starlink"}}),
                   {"@type": "SoftwareApplication", "name": "Space Radar", "applicationCategory": "EducationalApplication",
                    "operatingSystem": "Any, in a web browser", "url": f"{host}/", "isAccessibleForFree": True,
                    "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}}]
    page.share = Spec(key="starlink/index", name="Starlink train tonight", number=f"{groups(n)} objects, {counts['date']}", caption="Satellites",
                      kind="plain", colour="#9ec3ff", alt="Rings and a dot, captioned Starlink train tonight.")
    return page


def satellites_page(host: str, counts: dict, slugs: set) -> Page:
    n = counts["active"]
    day = date_words(counts["date"])
    approx = rounded_thousands(n)
    short = f"Free live 3D map of the ISS and {approx} satellites"
    desc = f"Where the ISS and {approx} satellites are right now, on a free live 3D map in a browser: Hubble, Tiangong and Starlink at their real positions, no account."
    link = lambda slug, text: f'<li><a href="../o/{slug}.html">{text}</a></li>' if slug in slugs else ""  # noqa: E731
    body = (
        '<p class="eyebrow"><span class="dot" style="background:#9ec3ff"></span>Satellites</p>\n'
        f"<h1>Live satellite map: {esc(approx)} objects at their real positions</h1>\n"
        f'<p class="lead">Space Radar draws the active satellites in orbit round the Earth, {esc(approx)} of them, each where its orbit says it is for this second, '
        "in 3D, in your browser, with no account.</p>\n"
        f'<p>Our saved element sets list <strong><span data-slot="count-active">{groups(n)}</span> active objects</strong> '
        f'(CelesTrak\'s active catalogue, saved <span data-slot="count-active-date">{esc(day)}</span>) and '
        f'<span data-slot="count-starlink">{groups(counts["starlink"])}</span> Starlink satellites, which are mostly the same ones counted again.</p>\n'
        '<div class="cta"><a class="btn btn--map" href="../">Open the live map</a><p>Free, with no account and no advertising.</p></div>\n'
        "<h2>Start with one</h2>\n"
        '<ul class="tagcloud">'
        + link("international-space-station", "International Space Station")
        + link("hubble-space-telescope", "Hubble Space Telescope")
        + link("tiangong-space-station", "Tiangong space station")
        + link("james-webb-space-telescope", "James Webb Space Telescope")
        + '<li><a href="../starlink/index.html">Starlink train tonight</a></li>'
        '<li><a href="../iss/index.html">Where is the ISS right now?</a></li></ul>\n'
        # internal #110: the other big families, each a page of its own (scripts/seo_families.py)
        "<h2>The big satellite families</h2>\n"
        '<ul class="tagcloud">' + "".join(f'<li><a href="../o/{esc(f["slug"])}.html">{esc(f["name"])} satellites</a></li>' for f in seo_families.families())
        + "</ul>\n"
        "<h2>What the map shows, and how</h2>\n"
        "<p>Each satellite's orbital elements are published by CelesTrak, and the page of the map works out where the satellite is at the instant on its clock "
        "(a model called SGP4), so the clock can be moved to the past or the future and the satellites move with it. Satellites are drawn larger than life: "
        "at their true size they would be invisible.</p>\n"
        '<div class="callout callout--note"><p><strong>Measured or computed?</strong> The elements are measured by tracking and republished; the positions are computed from them, '
        "and the older the elements the less a position can be trusted. Every card says how old its elements are. The count above is of objects listed on the day given, "
        "not a count of working satellites.</p></div>\n"
        '<p><a href="../t/satellites-and-junk.html">Trip: satellites and space junk</a> · '
        '<a href="../#trip=people-in-space">Where people are living in space right now</a></p>\n')
    foot = (f"<p>Source: {esc(counts['source'])}, read {esc(day)}. The browser replaces these counts with the saved copy's when the page opens.</p>\n")
    page = Page(path="satellites/index.html", title=short, description=desc, body=body, foot=foot, live="counts", og_title=f"Live satellite map: {approx} objects")
    page.jsonld = [webpage(host, page, [("Live satellite map", "")], extra={"about": {"@type": "Thing", "name": "Artificial satellites"}}),
                   {"@type": "SoftwareApplication", "name": "Space Radar", "applicationCategory": "EducationalApplication",
                    "operatingSystem": "Any, in a web browser", "url": f"{host}/", "isAccessibleForFree": True,
                    "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}}]
    page.share = Spec(key="satellites/index", name="Live satellite map", number=f"{approx} objects", caption="Satellites", kind="plain", colour="#9ec3ff",
                      alt="Rings and a dot, captioned Live satellite map.")
    return page


# --- planets tonight ------------------------------------------------------------------------------------

# sky/tonightbest.js phaseName()'s eight tokens, as a person says them.
MOON_PHASE_WORDS = {
    "new": "new", "waxingCrescent": "a waxing crescent", "firstQuarter": "near first quarter", "waxingGibbous": "waxing gibbous",
    "full": "full", "waningGibbous": "waning gibbous", "lastQuarter": "near last quarter", "waningCrescent": "a waning crescent",
}

def planets_page(host: str, today: str) -> Page:
    facts = node_json("planets", {"date": today, "place": REFERENCE_PLACE})
    place = facts["place"]["name"]
    night = date_words(today)
    ups = facts["planets"]
    # THE NIGHT RUNS PAST MIDNIGHT (review 2026-11-16): "On the evening of 16 November" was followed by four planets at
    # 06:06 to 06:36 UT, which are before dawn on the 17th. Every time now carries its own date, and the sentence says "night".
    def when(p: dict) -> str:
        d = dt.date.fromisoformat(p["bestUtc"][:10])
        return f"{p['bestUtc'][11:16]} UT on {d.day} {MONTHS[d.month - 1]}"
    if ups:
        parts = [f"{p['name']} (magnitude {p['mag']:g}, highest in the {p['compass']} at {when(p)}, {p['altDeg']}° up)" for p in ups]
        sentence = f"On the night of {night}, from {place}, the planets up in the dark are " + "; ".join(parts) + "."
    else:
        sentence = f"On the night of {night}, from {place}, no bright planet is well up while the sky is dark."
    if facts["notUp"]:
        sentence += f" Not well placed: {', '.join(facts['notUp'])}."
    moon = facts.get("moon")
    # The phase in words: the page printed the code's own token, "(firstQuarter)".
    moon_line = (f"The Moon is {moon['percent']} percent lit ({MOON_PHASE_WORDS.get(moon['phase'], 'its phase is not named here')}) and "
                 f"{'is' if moon['upTonight'] else 'is not'} up in the dark."
                 if moon else "")
    short = "Planets visible tonight: which, where and when"
    desc = "Which planets you can see tonight, where to look and when, worked out for your place in your browser, with tonight's list for London."
    items = "".join(f"<li>{esc(p['name'])}, magnitude {p['mag']:g}: highest at {esc(when(p))}, {p['altDeg']}° up in the {esc(p['compass'])}.</li>" for p in ups)
    body = (
        '<p class="eyebrow"><span class="dot" style="background:#ffc28a"></span>Sky tonight</p>\n'
        "<h1>Which planets can you see tonight?</h1>\n"
        # The night's own sentences (planets, magnitudes, compass points, the Moon) change with every build, so they cannot be a
        # catalog: in the other languages they stay in English, marked as such (lang="en", translate="no"), and the paragraph
        # under them says so (internal #476: the page was the only one with no /<lang>/ version).
        f'<p class="lead" lang="en" dir="ltr" translate="no">{esc(sentence)}</p>\n'
        f'<p class="dim">Worked out when this page was built, for {esc(night)} and {esc(place)} only (the build knows no other place). '
        "The list below is for your place and your moment, worked out in your browser. "
        "The sentence above and the list for the build's night are written in English on every language's page.</p>\n"
        '<div data-slot="planets-live" hidden>\n<h2>From your place tonight</h2>\n<p data-slot="planets-summary"></p>\n'
        '<ul class="sky-list" data-slot="planets-list"></ul>\n<p data-slot="planets-down" class="dim"></p>\n<p data-slot="moon-line"></p>\n</div>\n'
        f'<h2>From {esc(place)} on {esc(night)}</h2>\n<ul class="sky-list" lang="en" dir="ltr" translate="no">{items}</ul>\n<p lang="en" dir="ltr" translate="no">{esc(moon_line)}</p>\n'
        "<h2>Choose your place</h2>\n"
        + place_picker("This page starts from the place you set in the map, or a city guessed from your time zone. It does not ask your browser for a position unless you press the button.")
        + '<div class="cta"><a class="btn btn--map" href="../#trip=planets-tonight">See the sky from the ground</a>'
        "<p>The trip that takes every planet in turn, then shows where to look from your street.</p></div>\n"
        "<h2>How to read it</h2>\n"
        "<p>A planet is listed when it climbs at least 10° (Mercury and Venus, which never stray far from the Sun, 5°) while the sky is dark: between the end of "
        "evening twilight and the start of morning twilight, with the Sun more than 6° below the horizon. Magnitude is brightness: the lower, the brighter; "
        "0 is a bright star, −2 is brighter than any star. Planets do not twinkle much and shine with a steady light.</p>\n"
        '<div class="callout callout--note"><p><strong>Measured or computed?</strong> The positions are computed from the planets\' own orbits (Astronomy Engine) for the instant and the place; '
        "nothing is fetched. Brightness is a model of the planet's phase and distance.</p></div>\n"
        '<p><a href="../t/tonight-from-your-street.html">Tonight from your street</a> · <a href="../t/moon-phases.html">Why the Moon changes shape</a></p>\n'
        '<ul class="tagcloud"><li><a href="../how-far-are-the-planets/index.html">How far away are the planets right now?</a></li>'
        '<li><a href="../weight-on-other-worlds/index.html">What would you weigh on other worlds?</a></li>'
        '<li><a href="../age-on-other-planets/index.html">How old are you on other planets?</a></li></ul>\n')
    foot = f"<p>The sentence at the top was computed on {esc(night)} for {esc(place)}. It is rebuilt at every deploy; the live list is computed when you open the page.</p>\n"
    page = Page(path="planets-tonight/index.html", title=short, description=desc, body=body, foot=foot, live="planets", og_title=short, lastmod=today)
    page.jsonld = [webpage(host, page, [("Planets tonight", "")], extra={"about": {"@type": "Thing", "name": "Planets of the Solar System"}, "dateModified": today})]
    names = ", ".join(p["name"] for p in ups[:3]) or "the Moon and stars"
    page.share = Spec(key="planets-tonight/index", name="Planets visible tonight", number=names, caption=f"From {place}, {night}", kind="plain",
                      colour="#ffc28a", alt="Rings and a dot, captioned Planets visible tonight.")
    return page


# --- today in space (forge #546) ----------------------------------------------------------------------------

SEASON_WORDS = {"march": "March equinox", "june": "June solstice", "september": "September equinox", "december": "December solstice"}
# What each part's link does in the map, in the page's words (site/js/pages/live.js todayHref makes the link itself).
TODAY_ACTS = {"this-day": "Fly to the craft, on that day", "earth": "Go to the Earth", "sky": "See tonight's sky from the ground"}


def _and_list(names: list[str]) -> str:
    return names[0] if len(names) == 1 else ", ".join(names[:-1]) + " and " + names[-1]


def today_sentence(facts: dict) -> str:
    """The build's day in one paragraph of English, from what scripts/seo_facts.mjs `today` worked out (the day card's maths)."""
    day = date_words(facts["date"])
    bits = []
    earth, sky = facts.get("earth"), facts.get("sky")
    if earth:
        lat = f"{abs(earth['latDeg']):.1f}° {'N' if earth['latDeg'] >= 0 else 'S'}"
        season = SEASON_WORDS.get(earth["season"], "next solstice or equinox")
        turn = (f"on the day of the {season}" if earth["days"] == 0 else f"a day before the {season}" if earth["days"] == 1
                else f"{earth['days']} days before the {season}")
        bits.append(f"the Sun is overhead at {lat}, {turn}")
    if sky:
        bits.append(f"the Moon is {MOON_PHASE_WORDS.get(sky['phase'], 'in a phase not named here')}, {sky['pct']} percent lit")
    out = f"On {day} (UTC) " + "; ".join(bits) + "." if bits else f"On {day} (UTC)."
    if sky:
        names = {"mercury": "Mercury", "venus": "Venus", "mars": "Mars", "jupiter": "Jupiter", "saturn": "Saturn"}
        morning = [names[p["id"]] for p in sky["planets"] if p["when"] == "morning"]
        evening = [names[p["id"]] for p in sky["planets"] if p["when"] == "evening"]
        if morning or evening:
            sides = ([f"{_and_list(morning)} before dawn"] if morning else []) + ([f"{_and_list(evening)} after dusk"] if evening else [])
            out += " Clear of the Sun's glare: " + " and ".join(sides) + "."
        else:
            out += " No bright planet is clear of the Sun's glare."
    ev = facts.get("event")
    if ev:
        when = date_words(ev["date"][:10])
        out += f" {'On this day' if ev['exact'] else 'Near this day'} in space: {ev['mission']}, {ev['title'].rstrip('.')} ({when})."
    return out


def today_page(host: str, today: str) -> Page:
    facts = node_json("today", {"date": today})
    day = date_words(today)
    sentence = today_sentence(facts)
    parts = {p["id"]: p for p in facts["parts"]}
    en = ' lang="en" dir="ltr" translate="no"'
    cards = []
    for pid in ("this-day", "earth", "sky"):
        p = parts.get(pid)
        v = p or {"kicker": "", "title": "", "line": "", "source": "", "sourceUrl": "", "href": "../"}
        src = (f'<a data-f="source"{en} href="{esc(v["sourceUrl"])}">{esc(v["source"])}</a>' if pid == "this-day"
               else f'<span data-f="source"{en}>{esc(v["source"])}</span>')
        cards.append(
            f'<li data-part="{pid}"{"" if p else " hidden"}>'
            f'<p class="meta" data-f="kicker"{en}>{esc(v["kicker"])}</p>'
            f'<h3><a data-f="title"{en} href="{esc(v["href"])}">{esc(v["title"])}</a></h3>'
            f'<p data-f="line"{en}>{esc(v["line"])}</p>'
            f'<p class="dim">Source: {src}</p>'
            f'<p class="dim">{esc(TODAY_ACTS[pid])}</p></li>')
    short = "Today in space: the day, the Earth and the sky"
    desc = ("What happened on this day in space, where the Sun is overhead, the Moon's phase and the planets clear of the Sun, "
            "each a way into the 3D map.")
    body = (
        '<p class="eyebrow"><span class="dot" style="background:#ffd166"></span>Today</p>\n'
        "<h1>Today in space</h1>\n"
        # Like the planets page: the day's own sentence changes with every build, so it stays English on every language's page
        # (lang="en", translate="no") and the paragraph under it says so; the rest of the page is in the catalog.
        f'<p class="lead"{en}>{esc(sentence)}</p>\n'
        '<div class="cta"><a class="btn btn--map" href="../">Open today in the map</a>'
        "<p>The same three cards open the map's Today panel, each a way in.</p></div>\n"
        f'<p class="dim">The sentence above and the three cards were worked out when this page was built, for {esc(day)} in UTC. '
        "On the English page your browser works the cards out again for your own day. "
        "The sentence and the cards are written in English on every language's page.</p>\n"
        f'<h2 data-slot="today-when">Today in space, {esc(day)}</h2>\n'
        f'<ul class="cards today-parts" data-slot="today-parts">{"".join(cards)}</ul>\n'
        "<h2>Where each card comes from</h2>\n"
        "<ul>\n"
        "<li><strong>This day in space</strong> is a dated event of a mission the map follows, read on the page of that mission named under it. "
        "An event on today's date comes first; with none, the nearest within a fortnight, with its own date. A plan still in the future is never used.</li>\n"
        "<li><strong>The Earth today</strong> is worked out, not looked up: the latitude where the Sun stands overhead at noon UTC, and the days to the next solstice or equinox.</li>\n"
        "<li><strong>The sky today</strong> is worked out too: how much of the Moon is lit, and which of the five bright planets stand more than 18° from the Sun, "
        "in the morning or the evening sky.</li>\n"
        "</ul>\n"
        '<div class="callout callout--note"><p><strong>Measured or computed?</strong> The event is a measured, dated record from its mission\'s page. '
        "The Sun, the Moon and the planets are computed from their orbits (Astronomy Engine), here and in your browser; nothing is fetched from anyone else.</p></div>\n"
        "<h2>More for tonight</h2>\n"
        '<ul class="tagcloud"><li><a href="../planets-tonight/index.html">Which planets can you see tonight?</a></li>'
        '<li><a href="../events/index.html">Sky events: meteor showers, eclipses and solstices</a></li>'
        '<li><a href="../how-far-are-the-planets/index.html">How far away are the planets right now?</a></li></ul>\n')
    foot = f"<p>The sentence at the top was worked out for {esc(day)} (UTC). It is rebuilt at every deploy; the cards are worked out again when you open the page.</p>\n"
    page = Page(path="today/index.html", title=short, description=desc, body=body, foot=foot, live="today", og_title=short, lastmod=today)
    page.jsonld = [webpage(host, page, [("Today in space", "")], extra={"about": {"@type": "Thing", "name": "The sky and space missions today"}, "dateModified": today})]
    sky = parts.get("sky")
    page.share = Spec(key="today/index", name="Today in space", number=sky["title"] if sky else day, caption=day, kind="plain",
                      colour="#ffd166", alt="Rings and a dot, captioned Today in space.")
    return page


# --- events ------------------------------------------------------------------------------------------------

AT_WORDS = {"moon": "the Moon", "earth": "the Earth", "mercury": "Mercury", "venus": "Venus", "mars": "Mars", "jupiter": "Jupiter", "saturn": "Saturn"}
# Event kinds with nothing to work out per place: no place picker and no per-place script on their pages.
QUIET_KINDS = {"season", "full-moon", "lunar-eclipse", "conjunction"}


def link_of(ev: dict) -> str:
    return f"../#t={ev['link']['t']}&at={ev['link']['at']}"


def hh(iso: str) -> str:
    return iso[11:16] + " UT"


def event_sentence(ev: dict) -> str:
    f = ev["facts"]
    if ev["kind"] == "meteor-shower":
        sh = f["shower"]
        moon = f["moon"]
        s = (f"The {sh['display']} peak on {instant_words(f['instant'])}, with up to about {sh['zhr']} meteors an hour under a perfect dark sky, "
             f"coming from {sh['constellation']}. The Moon is about {moon['percent']} percent lit and {'waxing' if moon['waxing'] else 'waning'} "
             f"at the hour we state it for ({instant_words(f['moonAt'])}).")
        return s
    if ev["kind"] == "mission":
        m = f["mercury"]
        return (f"{ev['mission']}, the European and Japanese mission to Mercury, is due to enter orbit round the planet on {date_words(ev['happens'])}, "
                f"the date ESA gives (read {date_words(ev['sources'][0]['read'])}). That day Mercury stands {m['degrees']:g}° from the Sun in the "
                f"{'morning' if m['visibility'] == 'morning' else 'evening'} sky.")
    if ev["kind"] == "eclipse":
        kind = f["kind"]
        what = ("the Moon crosses in front of the Sun without covering it, leaving a ring of sunlight" if kind == "annular"
                else "the Moon covers the Sun completely for those inside its narrow path")
        return (f"On {date_words(f['instant'])} {what}: greatest eclipse at {instant_words(f['instant'])}, at {abs(f['latDeg']):g}° {'S' if f['latDeg'] < 0 else 'N'}, "
                f"{abs(f['lonDeg']):g}° {'W' if f['lonDeg'] < 0 else 'E'}. Computed with Astronomy Engine, checked {date_words(ev['checked_on'])}.")
    if ev["kind"] == "full-moon":  # internal #105
        return (f"The Moon is full at {instant_words(f['instant'])}, {groups(f['distanceKm'])} km from Earth, "
                f"{'nearer' if f['nearer'] else 'farther'} than its average distance of {groups(f['meanKm'])} km.")
    if ev["kind"] == "lunar-eclipse":
        if f["kind"] == "total":
            return (f"On {date_words(f['instant'])} the Moon moves wholly into the Earth's dark shadow: a total lunar eclipse, greatest at {instant_words(f['instant'])}, "
                    f"with about {f['totalMinutes']} minutes of totality. Computed with Astronomy Engine, checked {date_words(ev['checked_on'])}.")
        return (f"On {date_words(f['instant'])} the Moon passes through part of the Earth's dark shadow: a partial lunar eclipse, greatest at {instant_words(f['instant'])}, "
                f"with {f['umbralPercent']:g} percent of the Moon's disc in the shadow. Computed with Astronomy Engine, checked {date_words(ev['checked_on'])}.")
    if ev["kind"] == "conjunction":
        a, b = f["bodies"]
        return (f"At {instant_words(f['instant'])} {a['name']} and {b['name']} stand {f['separationDeg']:g}° apart, the closest they come in this meeting: "
                f"{a['name']} is {a['elongationDeg']}° and {b['name']} {b['elongationDeg']}° from the Sun, in the {a['visibility']} sky.")
    if ev["kind"] == "season":  # forge #90
        june = f["season"] == "june-solstice"
        return (f"The {'June' if june else 'December'} solstice falls at {instant_words(f['instant'])}, the same instant everywhere: the Sun stands "
                f"overhead at noon on the Tropic of {'Cancer' if june else 'Capricorn'}, {abs(f['sunDecDeg']):g}° {'north' if june else 'south'}, as far "
                f"{'north' if june else 'south'} as it goes. It is the longest day of the year {'north' if june else 'south'} of the equator and the shortest "
                f"{'south' if june else 'north'} of it.")
    return ""


def event_page(ev: dict, host: str, trips: dict) -> Page:
    f = ev["facts"]
    short = ev["short"]
    desc = ev["summary"]
    url = url_of(host, f"events/{ev['id']}.html")
    sentence = event_sentence(ev)
    rows = []
    where_static = ("Choose a city to see what this looks like from there. With scripts off, the map's Tonight view works out the same for the place you set in it.")
    sections = ""
    if ev["kind"] == "meteor-shower":
        sh = f["shower"]
        m = f["moon"]
        rows += [("Peak, computed", instant_words(f["instant"])), ("Rate in a perfect sky", f"up to about {sh['zhr']} an hour"),
                 ("Radiant", f"in {sh['constellation']}"), ("Parent body", sh["parent"]),
                 (f"Moon at {hh(f['moonAt'])} on {date_words(f['moonAt'][:10])}", f"{m['percent']} percent lit, {'waxing' if m['waxing'] else 'waning'}")]
        sections += ("<h2>What to expect</h2>\n"
                     f"<p>The rate quoted for a shower (its ZHR, {sh['zhr']} for the {esc(sh['display'])}) is what one observer would count in an hour under a perfect dark sky "
                     "with the radiant overhead: from a town, or with the radiant low, it is a fraction. Lie back, look at a wide patch of sky away from lights, "
                     "give your eyes twenty minutes, and expect meteors from any part of the sky, all tracing back to the radiant.</p>\n"
                     "<h2>What the Moon will do</h2>\n"
                     f"<p>At {esc(hh(f['moonAt']))} on {esc(date_words(f['moonAt'][:10]))} the Moon is {m['percent']} percent lit and {'waxing' if m['waxing'] else 'waning'}. "
                     "That is for anywhere on Earth; whether it is up from your place, and how high, is in the box above.</p>\n")
        for a in f["also"]:
            if a["what"] == "greatest-western-elongation":
                sections += ("<h2>Venus the same morning</h2>\n"
                             f"<p>Venus reaches its greatest western elongation on {esc(instant_words(a['instant']))}: {a['elongationDeg']:g}° from the Sun, "
                             "as far from it in the morning sky as it ever gets. It rises before the Sun and is the brightest point in the east before dawn.</p>\n")
                rows.append(("Venus, greatest western elongation", f"{instant_words(a['instant'])}, {a['elongationDeg']:g}°"))
    elif ev["kind"] == "mission":
        m = f["mercury"]
        rows += [("Date", date_words(ev["happens"])), ("Mercury that day", f"{m['degrees']:g}° from the Sun, {m['visibility']} sky"), ("Moon that day", f"{f['moonAtNoon']['percent']} percent lit")]
        sections += ("<h2>What happens</h2>\n"
                     "<p>BepiColombo is two orbiters flown together: ESA's Mercury Planetary Orbiter and JAXA's Mio. After six flybys of Mercury it enters orbit "
                     "on the date above, and the two orbiters separate on 9 and 10 December 2026 (both dates are ESA's). The insertion happens at Mercury, so there is nothing "
                     "to see from the ground. The map shows Mercury where it really is on that day; the spacecraft's own path in orbit is not drawn.</p>\n")
        where_static = "Choose a city to see where Mercury is in your sky that day."
    elif ev["kind"] == "eclipse":
        cities = f.get("cities") or []
        path = [c for c in cities if c["kind"] in ("annular", "total")]
        part = [c for c in cities if c["kind"] == "partial"][:8]
        rows += [("Greatest eclipse", instant_words(f["instant"])), ("Where", f"{abs(f['latDeg']):g}° {'S' if f['latDeg'] < 0 else 'N'}, {abs(f['lonDeg']):g}° {'W' if f['lonDeg'] < 0 else 'E'}"),
                 ("Kind", f["kind"])]
        sections += ("<h2>Who sees what</h2>\n"
                     + (f"<p>Of the cities the map knows, these lie in the path of the {esc(f['kind'])} eclipse (computed for each; the Sun may be low): "
                        + ", ".join(f"{esc(c['name'])} ({esc(c['country'])}), {c['obscuration']} percent at {esc(c['maxUtc'][11:16])} UT, Sun {c['altDeg']}° up" for c in path) + ".</p>\n"
                        if path else "<p>None of the cities the map knows lies in the narrow path of the central phase. A visitor in the path sees it at the greatest-eclipse time above; everyone in the wider band sees a partial eclipse.</p>\n")
                     + (f"<p>Partial eclipse, the largest share of the Sun covered, from other cities: "
                        + ", ".join(f"{esc(c['name'])} {c['obscuration']} percent" for c in part) + ".</p>\n" if part else "")
                     + "<h2>Look safely</h2>\n"
                       "<p>Never look at the Sun without eclipse glasses that meet the ISO 12312-2 standard, or a certified solar filter on a telescope or binoculars. "
                       "That holds for an annular eclipse, which has no safe moment of totality, and for every partial phase of a total one.</p>\n")
        if ev["id"] == "total-eclipse-2027":  # forge #553: the "will I see it" table, and the map's checker (scripts/seo_eclipse2027.py)
            import seo_eclipse2027
            sections += seo_eclipse2027.section()
    elif ev["kind"] == "season":  # forge #90
        june = f["season"] == "june-solstice"
        rows += [("Solstice, computed", instant_words(f["instant"])),
                 ("Sun overhead at noon", f"{abs(f['sunDecDeg']):g}° {'N' if june else 'S'}, the Tropic of {'Cancer' if june else 'Capricorn'}")]
        sections += ("<h2>What happens</h2>\n"
                     "<p>The Earth's axis is tilted 23.4° to its orbit. At a solstice the pole of one hemisphere leans most towards the Sun: there the Sun climbs "
                     "highest at noon and stays up longest, and inside the polar circle it does not set at all, while the other hemisphere has its shortest day "
                     "and, inside its polar circle, a day the Sun does not rise. After it the days begin to shorten again on one side and lengthen on the other.</p>\n")
        where_static = "A solstice is one instant for the whole Earth; the map's Tonight view gives your own sunrise and sunset for that day."
    elif ev["kind"] == "full-moon":  # internal #105
        gap = abs(f["distanceKm"] - f["meanKm"])
        rows += [("Full Moon, computed", instant_words(f["instant"])), ("The Moon's distance then", f"{groups(f['distanceKm'])} km"),
                 ("Against its average distance", f"{groups(gap)} km {'nearer' if f['nearer'] else 'farther'}"), ("Traditional name", ev["moon_name"])]
        # A full Moon that grazes the Earth's OUTER shadow (review 2026-11-16): NASA's table lists penumbral lunar eclipses on
        # 20 February, 18 July and 17 August 2027 (https://eclipse.gsfc.nasa.gov/LEdecade/LEdecade2021.html, read 2026-11-16),
        # and the full-Moon pages of those nights said nothing. Computed (scripts/seo_facts.mjs), never typed.
        if f.get("penumbral"):
            rows.append(("Also that night", f"a penumbral lunar eclipse, greatest at {instant_words(f['penumbral']['instant'])}"))
            sections += ("<h2>A faint eclipse the same night</h2>\n"
                         f"<p>At this full Moon the Moon passes through the Earth's outer shadow, the penumbra: a penumbral lunar eclipse, greatest at "
                         f"{esc(instant_words(f['penumbral']['instant']))}. The Moon dims slightly and is not cut by a dark edge, so most people notice nothing.</p>\n")
        sections += ("<h2>What a full Moon is</h2>\n"
                     "<p>The Moon is full when it stands opposite the Sun in the sky, so the whole face turned towards the Earth is lit. That is one instant for the whole "
                     "Earth, given above in UT; what differs from place to place is the local date and whether the Moon is above the horizon at that moment.</p>\n"
                     "<h2>Its distance</h2>\n"
                     "<p>The Moon's orbit is an ellipse, so its distance from the Earth changes from one full Moon to the next. The distance above is computed for the "
                     "instant of this one, from the centre of the Earth to the centre of the Moon, and set against the average of " + groups(f["meanKm"]) + " km.</p>\n"
                     "<h2>The traditional name</h2>\n"
                     "<p>The names given to each month's full Moon come from North American and European traditions written down in almanacs. They are folklore: "
                     "they say nothing about the Moon itself, and different almanacs give different names.</p>\n")
        where_static = "The map's Tonight view gives your own Moonrise and Moonset for that day."
    elif ev["kind"] == "lunar-eclipse":
        rows += [("Greatest eclipse", instant_words(f["instant"])), ("Kind", f["kind"]),
                 ("Moon's disc in the dark shadow", f"{f['umbralPercent']:g} percent"),
                 ("Time in the dark shadow", f"about {f['partialMinutes']} minutes, from the first touch to the last")]
        if f["kind"] == "total":
            rows.append(("Totality", f"about {f['totalMinutes']} minutes"))
        up = f["citiesUp"]
        sections += ("<h2>Who sees what</h2>\n"
                     + (f"<p>A lunar eclipse is seen from everywhere the Moon is above the horizon, which is the night side of the Earth at that moment. Of the {f['citiesCount']} cities "
                        f"the map knows, the Moon is at least 10° up at the greatest eclipse in {f['upCount']}; the highest are "
                        + ", ".join(f"{esc(c['name'])} ({esc(c['country'])}) at {c['altDeg']}°" for c in up) + " (computed for each).</p>\n" if up else
                        "<p>A lunar eclipse is seen from everywhere the Moon is above the horizon. At the greatest eclipse the Moon is below 10° in all the cities the map knows.</p>\n")
                     # WHOSE MINUTES (review 2026-11-16). NASA's five-millennium table (https://eclipse.gsfc.nasa.gov/LEdecade/LEdecade2021.html,
                     # read 2026-11-16) gives 01h11m of totality on 31 December 2028 where this page computes 72 minutes, and 00h56m and
                     # 02h21m in the dark shadow on 12 January and 6 July 2028 where it computes 58 and 143: the two size the Earth's shadow
                     # differently. The page says whose its numbers are and that NASA's run a little shorter.
                     + "<h2>How long, and by whose measure</h2>\n"
                       "<p>The times and lengths on this page are computed with Astronomy Engine, to the nearest minute. NASA's eclipse tables size the Earth's shadow "
                       "slightly differently, so the lengths they give for the same eclipse are a minute or two shorter.</p>\n"
                     + "<h2>Look safely</h2>\n"
                       "<p>Unlike a solar eclipse, a lunar eclipse is safe to look at with the naked eye, binoculars or a telescope: the Moon is only reflecting sunlight, and it is dimmer, not brighter.</p>\n")
        where_static = "The Moon must be above your horizon at the time above; the map's Tonight view tells you whether it is."
    elif ev["kind"] == "conjunction":
        a, b = f["bodies"]
        rows += [("Closest, computed", instant_words(f["instant"])), ("Apart in the sky", f"{f['separationDeg']:g}°")]
        for x in (a, b):
            rows.append((x["name"], f"magnitude {x['mag']:g}, {x['elongationDeg']}° from the Sun, {x['visibility']} sky, in {x['constellation']}"))
        rows.append(("Their distances from Earth", f"{a['name']} {a['distAu']:g} AU, {b['name']} {b['distAu']:g} AU"))
        look = ("in the east, low, before sunrise" if a["visibility"] == "morning" else "in the west, low, after sunset")
        sections += ("<h2>What a conjunction is</h2>\n"
                     f"<p>A conjunction is two bodies appearing close together in the sky. They only look close: {esc(a['name'])} is {a['distAu']:g} AU from the Earth and "
                     f"{esc(b['name'])} {b['distAu']:g} AU, one in front of the other as seen from here, and a long way apart in space.</p>\n"
                     "<h2>Where to look</h2>\n"
                     f"<p>Look {look}. Both are within {max(a['elongationDeg'], b['elongationDeg'])}° of the Sun, so a clear horizon helps; the closest approach is given in UT, "
                     "and the pair stays close for several days either side.</p>\n")
        where_static = "The map's Tonight view shows where each planet stands in your sky."
    dl = "".join(f"<div><dt>{esc(a)}</dt><dd>{esc(b)}</dd></div>" for a, b in rows)
    trip = ev.get("trip")
    trip_link = (f'<p><a href="../#trip={esc(trip)}">Take the trip: {esc(trips[trip])}</a></p>\n' if trip else "")
    srcs = "".join(f'<li><a href="{esc(s["url"])}" rel="nofollow">{esc(s["words"])}</a>, read {esc(date_words(s["read"]))}</li>' for s in ev["sources"])
    body = (
        f'<p class="eyebrow"><span class="dot" style="background:#ffc28a"></span>Sky event · {esc(date_words(f["instant"][:10]))}</p>\n'
        f"<h1>{esc(ev['name'])}</h1>\n"
        f'<p class="lead">{esc(sentence)}</p>\n'
        f'<div class="cta"><a class="btn btn--map" href="{esc(link_of(ev))}">Open the map at that moment</a>'
        f"<p>Sets the map's clock to {esc(instant_words(ev['link']['t']))} and flies to {esc(AT_WORDS.get(ev['link']['at'], ev['link']['at']))}.</p></div>\n"
        f"{trip_link}"
        f'<p class="cal"><a href="{esc(ev["id"])}.ics">Add to your calendar</a> with a reminder the day before, or <a href="sky-events.ics">subscribe to every sky event</a>.</p>\n'
        "<h2>The facts</h2>\n"
        f"<dl>{dl}</dl>\n"
        + ("<h2>Where to look from your place</h2>\n" + place_picker() + '<p data-slot="event-local" hidden></p>\n'
           if ev["kind"] not in QUIET_KINDS else "<h2>From your place</h2>\n")  # a solstice, a full Moon, a conjunction: nothing to compute per place
        + f'<p class="dim">{esc(where_static)}</p>\n'
        + sections
        + (f'<script type="application/json" id="event-data">{json.dumps({"kind": ev["kind"], "instant": f["instant"], "shower": ({"raH": f["shower"]["raH"], "decDeg": f["shower"]["decDeg"]} if "shower" in f else None), "also": f["also"]}, separators=(",", ":"))}</script>\n' if ev["kind"] not in QUIET_KINDS else "")  # a page without a per-place box has no per-place script
        + '<h2>Sources</h2>\n<ul>' + srcs + "</ul>\n"
        '<div class="callout callout--note"><p><strong>Measured or computed?</strong> '
        + ("The instant of the solstice is computed with Astronomy Engine, the same library the map uses. Nothing on this page is typed in."
           if ev["kind"] == "season" else
           "The instant, the distance and the other numbers on this page are computed with Astronomy Engine, the same library the map uses. "
           f"Only the traditional name is typed, from an almanac, read {esc(date_words(ev['sources'][0]['read']))}."
           if ev["kind"] == "full-moon" else
           "The instants, distances and angles on this page are computed with Astronomy Engine, the same library the map uses, and were checked by a person on "
           f"{esc(date_words(ev['checked_on']))}."
           if ev["kind"] in ("lunar-eclipse", "conjunction") else
           "Dates of the showers and of the eclipses are computed with Astronomy Engine, the same library the map uses, "
           f"and were read by a person on {esc(date_words(ev['checked_on']))}. The Moon's percentage is computed. Rates are the IMO's and are not predictions of what you will count."
           if ev["kind"] != "mission" else
           "The date is ESA's, read on the day given; a spacecraft's date can move, and this page is rebuilt from the registry when it does. The planet's position is computed.")
        + "</p></div>\n"
        '<p><a href="index.html">All the sky events</a></p>\n')
    page = Page(path=f"events/{ev['id']}.html", title=short, description=desc, body=body, live="event", og_title=ev["name"], og_type="article", kind="event",
                lastmod=str(ev["checked_on"]))
    start = f["instant"] if ev["kind"] != "mission" else str(ev["happens"])
    event_ld = {"@type": "Event", "@id": f"{url}#event", "name": ev["name"], "description": sentence, "startDate": start,
                "eventStatus": "https://schema.org/EventScheduled", "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
                "isAccessibleForFree": True, "url": url, "inLanguage": "en",
                "location": [{"@type": "VirtualLocation", "url": url}],
                "organizer": {"@type": "Organization", "name": "Space Radar", "url": f"{host}/"}}
    # Google's Event rich result asks for name, startDate and location, and recommends an image and offers (internal #50): the share picture
    # the page already draws, and the free ticket every event here is.
    event_ld["image"] = [f"{host}/{Spec(key='events/' + ev['id'], name='').rel}"]
    event_ld["offers"] = {"@type": "Offer", "url": url, "price": "0", "priceCurrency": "USD", "availability": "https://schema.org/InStock"}
    if ev["kind"] == "meteor-shower":
        event_ld["location"].append({"@type": "Place", "name": "The night sky, wherever the radiant is above the horizon", "address": "Worldwide"})
        event_ld["eventAttendanceMode"] = "https://schema.org/MixedEventAttendanceMode"
    elif ev["kind"] == "eclipse":
        event_ld["location"].append({"@type": "Place", "name": f"The path of the {f['kind']} eclipse and the band of partial eclipse round it", "address": "Worldwide"})
        event_ld["eventAttendanceMode"] = "https://schema.org/MixedEventAttendanceMode"
    elif ev["kind"] in ("lunar-eclipse", "full-moon"):
        event_ld["location"].append({"@type": "Place", "name": "Everywhere on Earth where the Moon is above the horizon", "address": "Worldwide"})
        event_ld["eventAttendanceMode"] = "https://schema.org/MixedEventAttendanceMode"
    page.jsonld = [webpage(host, page, [("Sky events", "events/index.html"), (ev["name"], "")], extra={"about": {"@id": f"{url}#event"}}), event_ld]
    page.share = Spec(key=f"events/{ev['id']}", name=ev["name"], number=date_words(f["instant"][:10]), caption="Sky event", kind="plain", colour="#ffc28a",
                      alt=f"Rings and a dot, captioned {ev['name']}.")
    return page


KIND_WORDS = {"meteor-shower": ("meteor shower", "meteor showers"), "eclipse": ("solar eclipse", "solar eclipses"),
              "lunar-eclipse": ("lunar eclipse", "lunar eclipses"), "full-moon": ("full Moon", "full Moons"),
              "conjunction": ("conjunction", "conjunctions"), "season": ("solstice", "solstices"), "mission": ("mission event", "mission events")}
def calendar_entries(events: list[dict], host: str) -> list[dict]:
    """The events as scripts/seo_calendar.py takes them: each names its page and ends on the link that opens the map at that moment."""
    out = []
    for ev in events:
        f = ev["facts"]
        mission = ev["kind"] == "mission"
        link = f"{host}/#t={ev['link']['t']}&at={ev['link']['at']}"
        out.append({"id": ev["id"], "kind": ev["kind"], "name": ev["name"], "start": ev["happens"] if mission else f["instant"], "all_day": mission,
                    "minutes": 120 if ev["kind"] in ("meteor-shower", "lunar-eclipse") else 60,
                    "description": f"{event_sentence(ev)} Open the map at that moment: {link}", "url": url_of(host, f"events/{ev['id']}.html"),
                    "category": KIND_WORDS[ev["kind"]][0].capitalize()})
    return out


# The index groups its list: (heading, kinds). A heading with no event is left out.
INDEX_GROUPS = [("Meteor showers", ("meteor-shower",)), ("Eclipses", ("eclipse", "lunar-eclipse")), ("Full Moons", ("full-moon",)),
                ("Planets close together", ("conjunction",)), ("Solstices and missions", ("season", "mission"))]
FEED_LINKS = [("sky-events.ics", "Every sky event"), ("showers.ics", "Meteor showers"), ("eclipses.ics", "Solar and lunar eclipses"),
              ("moons.ics", "Full Moons"), ("sky.ics", "Solstices, planet meetings and missions")]


def events_index_description(ordered: list[dict]) -> str:
    """The index's description from the rows themselves (forge #90: it said "to August 2027" while the rows ran to December)."""
    first, last = ordered[0]["facts"]["instant"][:10], ordered[-1]["facts"]["instant"][:10]
    month = lambda d: date_words(d).split(" ", 1)[1]  # noqa: E731 ("16 November 2026" -> "November 2026")
    return (f"{len(ordered)} dated sky events from {month(first)} to {month(last)}: showers, eclipses, full Moons, planet meetings and solstices, "
            "each with a map link and calendar file.")


def events_index(events: list[dict], host: str) -> Page:
    short = "Sky events: meteor showers, eclipses and solstices"
    ordered = sorted(events, key=lambda e: e["facts"]["instant"])
    desc = events_index_description(ordered)
    cards = lambda rows: "".join(  # noqa: E731
        f'<li><h3><a href="{esc(e["id"])}.html">{esc(e["name"])}</a></h3><p>{esc(date_words(e["facts"]["instant"][:10]))}</p><p>{esc(e["summary"])}</p></li>' for e in rows)
    items = "".join(f'</ul>\n<h2>{esc(head)}</h2>\n<ul class="cards">' + cards([e for e in ordered if e["kind"] in kinds]) for head, kinds in INDEX_GROUPS
                    if any(e["kind"] in kinds for e in ordered))[len("</ul>\n"):]
    feeds = "".join(f'<li><a href="{f}">{esc(w)}</a></li>' for f, w in FEED_LINKS)
    body = ('<p class="eyebrow">Sky events</p>\n<h1>Sky events, with a link into the map at each moment</h1>\n'
            '<p class="lead">Every event here has a date computed or taken from an agency, what the Moon will do, what your place will see, and a link that opens the map at that moment.</p>\n'
            f'{items}</ul>\n<h2>Put them in your calendar</h2>\n'
            "<p>Each event page has its own calendar file. To follow a whole kind, add one of these as a calendar subscription (in your calendar app, add a calendar from an address): "
            "every entry links back to its page.</p>\n"
            f'<ul class="tagcloud">{feeds}</ul>\n<p class="dim">Dates are computed with Astronomy Engine and checked by a person; a mission\'s date is its agency\'s. '
            "The sources are on each page.</p>\n")
    page = Page(path="events/index.html", title=short, description=desc, body=body, og_title=short)
    page.jsonld = [webpage(host, page, [("Sky events", "")], page_type="CollectionPage"),
                   {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": i, "url": url_of(host, f"events/{e['id']}.html"), "name": e["name"]}
                                                              for i, e in enumerate(ordered, start=1)]}]
    page.share = Spec(key="events/index", name="Sky events", number=f"{len(events)} dated events", caption="Space Radar", kind="plain", colour="#ffc28a",
                      alt="Rings and a dot, captioned Sky events.")
    return page


# --- the link-in-bio page (internal #106) ----------------------------------------------------------------------------

LINKS_SHOWN = 6


def lab_description(door: str) -> str:
    """A Lab page's own meta description (what the door is), read from its file; "" when the file has none."""
    m = re.search(r'<meta name="description" content="([^"]*)"', (ROOT / "site" / door).read_text(encoding="utf-8"))
    return html_unescape(m.group(1)) if m else ""


# --- the Leo Triplet: a group's page at the address that used to be one galaxy's ----------------------------------

LEO_TRIPLET_SLUG = "leo-triplet"
LEO_TRIPLET_SOURCE = "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-66/"


def leo_triplet_page(host: str, by_slug: dict) -> Page:
    """/o/leo-triplet.html: the group, linking its two Messier galaxies (review 2026-11-16).

    The address is indexed and linked: until that day it showed M65 alone under the group's name (OpenNGC gives both M65
    and M66 the nickname "Leo Triplet", so the two shared one page and M66 had none). Each galaxy now has its own page,
    and this one stays, saying what the triplet is. Every number on it is the two galaxies' own first sentence, never
    typed here. NASA's Messier 66 page (read 2026-11-16) is where the three members are named: M66 and "its neighbor M65,
    both of which belong to the Leo Triplet of galaxies. (The third member, NGC 3628 ... is not included in the Messier
    catalog)".
    """
    m65, m66 = by_slug.get("m65"), by_slug.get("m66")
    if m65 is None or m66 is None:
        raise SystemExit("seo_pages: the Leo Triplet's page needs the object pages of M65 and M66 (o/m65.html, o/m66.html)")
    short = "The Leo Triplet: M65, M66 and NGC 3628"
    desc = "The Leo Triplet is three spiral galaxies close together in the constellation Leo: M65, M66 and NGC 3628. Two have a page here, each at its own distance."
    lead = "The Leo Triplet is three spiral galaxies close together in the constellation Leo: M65, M66 and NGC 3628."
    body = ('<p class="eyebrow"><span class="dot" style="background:#c9a0ff"></span>Deep sky, a group of galaxies</p>\n'
            "<h1>The Leo Triplet</h1>\n"
            f'<p class="lead">{esc(lead)}</p>\n'
            "<p>Two of the three are in Charles Messier's catalogue and each has a page of its own here. The third, NGC 3628, is not a Messier "
            "object and is not on this map.</p>\n"
            '<ul class="sky-list">'
            f'<li><a href="m65.html">M65</a>. {esc(m65["lead"])}</li>'
            f'<li><a href="m66.html">M66</a>. {esc(m66["lead"])}</li>'
            "</ul>\n"
            "<p>This address used to show M65 alone under the group's name. The Leo Triplet is the three galaxies together, and neither of them alone.</p>\n"
            '<div class="cta"><a class="btn btn--map" href="../#go=dso-m66">Fly to M66 in 3D</a>'
            "<p>M65 is beside it on the map, at its own distance.</p></div>\n")
    foot = (f'<p>The members of the group: NASA, <a href="{LEO_TRIPLET_SOURCE}" rel="nofollow">Messier 66</a>. '
            "The two galaxies' distances and sizes are their own pages' and are sourced there.</p>\n")
    page = Page(path=f"o/{LEO_TRIPLET_SLUG}.html", title=title_with_site(short), description=desc, body=body, foot=foot, og_title=short, og_type="article", kind="object")
    url = url_of(host, page.path)
    page.jsonld = [webpage(host, page, [("Deep sky", ""), ("The Leo Triplet", "")], page_type="CollectionPage", extra={"about": {"@id": f"{url}#group"}}),
                   {"@type": "Thing", "@id": f"{url}#group", "name": "Leo Triplet", "description": lead, "url": url,
                    "hasPart": [{"@type": "Thing", "name": g["name"], "url": url_of(host, f"o/{g['slug']}.html")} for g in (m65, m66)]}]
    page.share = Spec(key=f"o/{LEO_TRIPLET_SLUG}", name="The Leo Triplet", number="M65, M66 and NGC 3628", caption="Group of galaxies", kind="plain",
                      colour="#c9a0ff", alt="Rings and a dot, captioned The Leo Triplet, M65, M66 and NGC 3628.")
    return page


def links_page(host: str) -> Page:
    """/links/: the last six Instagram posts, each with the page it shows, tagged ?from=ig-<id> (registry/link-in-bio.yaml)."""
    doc = yml("link-in-bio.yaml")
    posts = doc["posts"][:LINKS_SHOWN]
    short = "Link in bio: open the latest posts in 3D"
    desc = "The latest Space Radar Instagram posts, each with the simulator or trip it showed, to open and try in your browser. No account needed."
    cards = ""
    for p in posts:
        door = p["door"]
        label = "Fly the trip" if door.startswith("t/") else "Open the simulator"
        cards += (f'<li><h3 translate="no" lang="en">{esc(p["title"])}</h3>'
                  f'<p translate="no" lang="en">{esc(lab_description(door) if door.startswith("lab/") else "")}</p>'
                  f'<p><a class="btn btn--map" href="../{esc(door)}?from=ig-{esc(p["id"])}">{label}</a></p></li>')
    insta = next(u for n, u in ACCOUNTS if n == "Instagram")
    body = ('<p class="eyebrow">From Instagram</p>\n<h1>Open it in your browser</h1>\n'
            '<p class="lead">Each post below was about something you can open and move yourself: no account, nothing to install.</p>\n'
            f'<ul class="cards">{cards}</ul>\n'
            '<h2>Or start from the whole map</h2>\n'
            '<p><a class="btn btn--map" href="../?from=ig-map">Open the 3D map</a></p>\n'
            f'<p class="dim">The posts are on <a href="{esc(insta)}" rel="me noopener">Instagram</a>. This page counts nothing about you: the tag after each address says only which post sent you here.</p>\n')
    page = Page(path="links/index.html", title=short, description=desc, body=body, og_title=short, lastmod=str(doc["listed_on"]))
    page.jsonld = [webpage(host, page, [("Link in bio", "")], page_type="CollectionPage"),
                   {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": i, "name": p["title"],
                                                               "url": url_of(host, p["door"])} for i, p in enumerate(posts, start=1)]}]
    page.share = Spec(key="links/index", name="Open it in your browser", number=f"{len(posts)} latest posts", caption="Space Radar", kind="plain", colour="#ffc28a",
                      alt="Rings and a dot, captioned Open it in your browser.")
    return page


# --- the trust pages -------------------------------------------------------------------------------------

def counts_of_registries() -> dict:
    layers = [r for r in yml("layers.yaml").get("layers", []) if r.get("enabled", True) is not False]
    # "sources" are the publishers of the enabled rows and "feeds" the enabled rows: the rule is written
    # where the numbers are made, scripts/count_facts.py source_counts(). Never len() of the registry here.
    src = count_facts.source_counts()
    return {"layers": len(layers), "trips": len(yml("tours.yaml")["tours"]), "sources": src["sources"], "feeds": src["feeds"]}


def licence_name() -> str:
    first = (ROOT / "LICENSE").read_text(encoding="utf-8").strip().splitlines()[0].strip()
    return first or "MIT License"


def about_page(host: str) -> Page:
    n = counts_of_registries()
    short = "About Space Radar: a free, honest 3D map of space"
    desc = "What Space Radar is, why it exists, who makes it, why it stays free, and what the name does and does not mean."
    me = "".join(f'<li><a href="{esc(u)}" rel="me noopener">{esc(name)}</a></li>' for name, u in ACCOUNTS)
    body = (
        '<p class="eyebrow">About</p>\n<h1>About Space Radar</h1>\n'
        '<p class="lead">Space Radar is a free 3D map of space in a web browser: the satellites and the space station, launches, probes, the planets, '
        "the nearest stars and the galaxies, each drawn where it really is, with where the numbers come from.</p>\n"
        "<h2>What it is</h2>\n"
        f"<p>It draws {n['layers']} layers and reads {n['feeds']} feeds from {n['sources']} public sources to do it, and offers {n['trips']} guided trips that fly the camera from stop to stop. "
        "Every position is worked out in the visitor's own browser from public data, for the instant on the clock: satellites from their orbital elements, planets "
        "and probes from ephemerides. The clock can be moved, and the sky moves with it.</p>\n"
        # b200-f4-cards: begin (forge #170: the one line the issue asks for, and what stands behind it)
        "<p><strong>Built for phones first:</strong> on an emulated mid-range phone over slow 4G, the map draws its first frame in about 8 seconds, "
        "after a first load of 1.9 MB (measured on 7 November 2026). It draws with WebGL, which every current browser has, and needs no WebGPU and no install "
        f'(<a href="{GITHUB}/blob/main/docs/FIRST_LOAD.md">how it is measured</a>).</p>\n'
        # b200-f4-cards: end
        "<h2>Why it exists</h2>\n"
        "<p>Space is easy to see and hard to understand in the wrong picture. Most pictures of the Solar System are not to scale, most satellite maps are 2D, and "
        "almost none say what is measured and what is imagined. This one is built to be honest about that first, and beautiful second.</p>\n"
        "<h2>Who makes it</h2>\n"
        f'<p>It is an open-source project, <a href="{GITHUB}">Sara-Managed-Projects/space-radar</a> on GitHub, written in the open under the {esc(licence_name())}. '
        "Anyone can read the code, run a copy, report a wrong number or suggest an idea there, and the people who have contributed are named in the repository's history. "
        "There is no company behind a paywall and no person's name on the page: the project is the code and its sources.</p>\n"
        "<h2>Free, and staying usable</h2>\n"
        "<p>Space Radar needs no account and shows no advertising, and it counts visits only if you say yes "
        '(<a href="https://www.spaceradar.ai/legal/privacy/index.html">the privacy policy</a>). Optional paid plans may add extras; the whole sky stays free. '
        "No promise about a website can be a promise about forever, so this is the one that can be kept: "
        "the code is open, and a copy runs on any computer with no internet at all, from a zip file (see <a href=\"../teachers/index.html\">the page for teachers</a>). "
        "If this site ever went away, the map would not.</p>\n"
        "<h2>The name</h2>\n"
        "<p>\"Radar\" here means a sweep of what is up there, not a radio echo: nothing on this site is detected by us. Every position is computed from catalogues that others publish, "
        "and every card says which and how old. Space Radar is not part of, and not endorsed by, NASA, ESA, CelesTrak or any space agency or company, and other products use similar words.</p>\n"
        "<h2>How to trust it</h2>\n"
        '<ul class="tagcloud"><li><a href="../accuracy/index.html">How accurate it is</a></li><li><a href="../sources/index.html">Where every number comes from</a></li>'
        '<li><a href="../read/index.html">Long reads: what each release added, and how it is known</a></li>'
        '<li><a href="../nasa-eyes-alternative/index.html">How it compares with NASA\'s Eyes on the Solar System</a></li>'
        # b200-f9-reach: begin
        '<li><a href="../solar-system-scope-alternative/index.html">How it compares with Solar System Scope</a></li>'
        '<li><a href="../spaceengine-alternative-mac/index.html">With SpaceEngine</a></li>'
        '<li><a href="../live-satellite-tracker-3d/index.html">With Cosmoscope</a></li>'
        '<li><a href="../creators/index.html">For creators: using footage, and the free 3D models</a></li>'
        # b200-f9-reach: end
        '<li><a href="../first-pull-request/index.html">Your first pull request: good first issues in three.js and beyond</a></li>'
        f'<li><a href="{GITHUB}/blob/main/CREDITS.md">Credits and licences</a></li></ul>\n'
        f'<h2>Find us</h2>\n<ul class="tagcloud">{me}</ul>\n'
        + subscribe_form("../", f"{host}/about/index.html", form_id="updates", title="Get Space Radar by email", variant="card",
                         text="New features of the map, journal posts, news of the space games, the sky's coming events, new 3D models and films: pick what you want, "
                              "nothing more. Free, and you can leave in one click.") + "\n")
    page = Page(path="about/index.html", title=short, description=desc, body=body, og_title=short)
    page.jsonld = [webpage(host, page, [("About", "")], page_type="AboutPage")]
    page.share = Spec(key="about/index", name="About Space Radar", number=f"{n['layers']} layers, {n['sources']} sources", caption="Space Radar", kind="plain",
                      colour="#ff9f43", alt="Rings and a dot, captioned About Space Radar.")
    return page


# THE OLD PRIVACY PAGE (2026-11-10, moved 2026-11-24). The privacy policy, with the cookie policy, the terms and the rest,
# is now the legal hub at /legal/ (built from the internal repo's legal/ with the shared web-kit, in every language, and
# deployed to the bucket's legal/ prefix). Every subscribe form and the footer link there. This address keeps working for
# old links and for the consent records of the email updates (version 2026-11-10 of this page, whose email part the new
# policy keeps unchanged): a short page that says where the policy is, sends a browser on, and is not indexed.
POLICY = "2026-11-10"
LEGAL_PRIVACY = "https://www.spaceradar.ai/legal/privacy/index.html"


def privacy_page(host: str) -> Page:
    short = "Privacy: the policy has moved"
    desc = ("Space Radar's privacy policy is now one of its legal pages, with the cookie policy and the terms: "
            "what is kept, why, for how long, and your rights.")
    body = (
        '<p class="eyebrow">Privacy</p>\n<h1>The privacy policy has moved</h1>\n'
        f'<p class="lead">It is now at <a href="{LEGAL_PRIVACY}">spaceradar.ai/legal/privacy</a>, beside the cookie policy, the terms '
        "and the other legal pages.</p>\n"
        f'<p><a href="{LEGAL_PRIVACY}">Read the privacy policy</a> · <a href="https://www.spaceradar.ai/legal/index.html">All legal pages</a></p>\n'
        f'<p class="dim">The part about the email updates is unchanged from version {POLICY} of this page, which was here until 24 November 2026.</p>\n')
    page = Page(path="privacy/index.html", title=short, description=desc, body=body, og_title=short, kind="alias",
                canonical=LEGAL_PRIVACY, robots="noindex, follow", in_sitemap=False,
                extra_script=f'<script>location.replace("{LEGAL_PRIVACY}")</script>\n')
    page.jsonld = [webpage(host, page, [("Privacy", "")], extra={"dateModified": "2026-11-24"})]
    return page


# What the comparison page says about NASA's Eyes is read from NASA's own pages on this day, and dated on the page.
EYES_READ = "30 October 2026"
EYES_FAQ = "https://science.nasa.gov/eyes/faq"
EYES_NEWS = "https://www.jpl.nasa.gov/news/explore-the-solar-system-with-nasas-new-and-improved-3d-eyes/"
EYES_APP = "https://eyes.nasa.gov/apps/solar-system/"


def eyes_page(host: str) -> Page:
    """Space Radar beside NASA's Eyes on the Solar System: what each does, from each one's own pages, so a reader can pick."""
    n = counts_of_registries()
    short = "Open-source alternative to NASA's Eyes, in a browser"
    desc = ("Space Radar and NASA's Eyes on the Solar System side by side: both free 3D maps of space in a browser. "
            "Who makes each, what each shows, offline and source code.")
    rows = [
        ("Who makes it", "NASA's Jet Propulsion Laboratory", f'An open-source project on <a href="{GITHUB}">GitHub</a>, not part of NASA'),
        ("Cost and account", "Free to use", "Free; no account needed, no advertising"),
        ("Where it runs", "A web browser, on a phone, tablet or computer, Linux included", "A web browser, on a phone, tablet or computer"),
        ("Internet", "NASA's FAQ says it needs an internet connection",
         'Online, or with no internet from a copy downloaded once (<a href="../teachers/index.html">three steps</a>)'),
        ("Source code", "NASA's pages we read do not say it is open source", f"Open, under the {esc(licence_name())}: anyone may read, run or change it"),
        ("What it shows best", "NASA's missions: renderings of 126 NASA spacecraft, their paths from 1949 to 2049",
         f"Where things are right now: satellites and the space station, launches, probes, planets, the nearest stars; {n['layers']} layers from {n['sources']} public sources"),
        ("Stories to follow", "Mission events such as Perseverance's landing and Voyager's Grand Tour", f"{n['trips']} guided trips, with a present mode for a classroom"),
    ]
    table = "".join(f"<tr><th scope=\"row\">{a}</th><td>{b}</td><td>{c}</td></tr>" for a, b, c in rows)
    body = (
        '<p class="eyebrow">Compare</p>\n<h1>Space Radar and NASA\'s Eyes on the Solar System</h1>\n'
        '<p class="lead">Both are free 3D maps of space that run in a web browser. NASA\'s Eyes is the deeper look at NASA\'s own spacecraft and missions. '
        "Space Radar is open source, centres on what is overhead right now, from satellites to the nearest stars, and runs with no internet from a copy. "
        "Many people will want both.</p>\n"
        '<div class="cta"><a class="btn btn--map" href="../">Open Space Radar</a><p>NASA\'s Eyes is at <a href="' + EYES_APP + '">eyes.nasa.gov</a>.</p></div>\n'
        "<h2>Side by side</h2>\n"
        '<div class="tbl__s"><table><thead><tr><th></th><th>NASA\'s Eyes on the Solar System</th><th>Space Radar</th></tr></thead>'
        f"<tbody>{table}</tbody></table></div>\n"
        "<h2>When to use NASA's Eyes</h2>\n"
        "<p>To follow a NASA mission: where a spacecraft went, when, and what it looks like. NASA's Jet Propulsion Laboratory says it has renderings of 126 NASA spacecraft "
        "and follows spacecraft and planets from 1949 to 2049. Nothing here replaces that.</p>\n"
        "<h2>When to use Space Radar</h2>\n"
        "<ul>\n"
        "<li>You want to know what is above you now: the space station, a Starlink train, tonight's planets, each placed from public data for the moment on the clock.</li>\n"
        "<li>You teach in a room with poor or no internet: a downloaded copy runs from a folder, with no install beyond Python to serve it.</li>\n"
        "<li>You want to read the code, check a number, or change something: every source is listed and every card says how old its data is.</li>\n"
        "</ul>\n"
        "<h2>Other open-source choices</h2>\n"
        "<p>OpenSpace and Celestia are open-source 3D space programs, installed on a computer rather than opened in a browser. "
        "Stellarium is an open-source planetarium for the sky as seen from the ground.</p>\n"
        "<h2>How this page was checked</h2>\n"
        f'<p>What it says about NASA\'s Eyes was read on {EYES_READ} from <a href="{EYES_FAQ}">NASA\'s Eyes FAQ</a> and '
        f'<a href="{EYES_NEWS}">JPL\'s announcement of the browser version</a> (2 September 2022). If it is out of date, '
        f'<a href="{ACCURACY_FORM}">tell us</a> {ON_GITHUB} and it will be corrected. Space Radar is not part of, and not endorsed by, NASA or JPL.</p>\n')
    page = Page(path="nasa-eyes-alternative/index.html", title=short, description=desc, body=body, og_title=short)
    page.jsonld = [webpage(host, page, [("Space Radar and NASA's Eyes", "")])]
    page.share = Spec(key="nasa-eyes-alternative/index", name="Space Radar and NASA's Eyes", number="both free, one open source", caption="Compare", kind="plain",
                      colour="#ff9f43", alt="Rings and a dot, captioned Space Radar and NASA's Eyes.")
    return page


# The starter issues as counted on GitHub on this day, and dated on the page: the links below always show today's list.
STARTER_READ = "1 November 2026"
STARTER_COUNT = 269
STARTER_QUERY = 'is:issue is:open label:"good first issue" no:assignee -linked:pr -label:sara:doing'
STARTER_TRACKS = [
    ("data", "Check a number against its source", "Name the page and the day a figure was read, in one YAML comment", "a browser"),
    ("docs", "Tidy words and comments", "Fix a comment that points at a file which has moved", "a browser"),
    ("tests", "Write a test", "Pin what one small function returns, in a new test file", "Node 22, or a Codespace"),
    ("code", "Make a small code change", "Make a script answer --help instead of printing a traceback", "Python 3 or Node 22"),
    ("ui", "CSS and how things look", "Put one spacing value on the 4 px grid", "a browser"),
    ("lab", "Make something you can see", "Build one small simulator in one HTML file, with no libraries", "a browser"),
]


def starter_link(track: str | None = None) -> str:
    q = STARTER_QUERY + (f" label:track:{track}" if track else "")
    return f"{GITHUB}/issues?q=" + quote_plus(q)


def first_pr_page(host: str) -> Page:
    """For someone looking for a first pull request in a three.js space project: what the work is, and who reads it."""
    short = "A three.js space project for your first pull request"
    desc = ("Space Radar is an open-source three.js map of space with labelled good first issues. "
            "Each names the file, the change and the check to run. No build step, MIT.")
    rows = "".join(f'<tr><th scope="row"><a href="{esc(starter_link(t))}">{esc(what)}</a></th><td>{esc(eg)}</td><td>{esc(need)}</td></tr>'
                   for t, what, eg, need in STARTER_TRACKS)
    body = (
        '<p class="eyebrow">Contribute</p>\n<h1>A three.js space project for your first pull request</h1>\n'
        f'<p class="lead">Space Radar is an open-source 3D map of space, built with three.js and plain ES modules, with no build step. '
        f"On {STARTER_READ} it had {STARTER_COUNT} open good first issues that nobody had taken. "
        "Each one names the file, the change, the check to run and when it is done. Many need no three.js at all.</p>\n"
        f'<div class="cta"><a class="btn btn--map" href="{esc(starter_link())}">See the open issues</a><p>The list is GitHub\'s own, so it is always current.</p></div>\n'
        "<h2>Choose by what you like doing</h2>\n"
        '<div class="tbl__s"><table><thead><tr><th>Track</th><th>A typical task</th><th>You need</th></tr></thead>'
        f"<tbody>{rows}</tbody></table></div>\n"
        "<h2>What the code is like</h2>\n"
        "<ul>\n"
        "<li>The app is served as it is: no bundler and no framework. Clone it, run Python's built-in web server, and it opens.</li>\n"
        "<li>The rendering is three.js. Most of what the map knows lives in YAML registries, each row with a source.</li>\n"
        "<li>One command, <code>scripts/check.sh</code>, runs the fast checks a pull request meets and says how to fix each failure.</li>\n"
        "<li>The licence is MIT.</li>\n"
        "</ul>\n"
        "<h2>What happens to your pull request</h2>\n"
        "<p>If the checks are green and it is not a draft, it merges on its own, and you are named in the release notes and in the contributors list. "
        "A change to what the product does is discussed in an issue first.</p>\n"
        "<p>Most commits come from an account operated by AI coding agents under the project's founder, and that account is held to the same tests and sources as everyone else. "
        f'The <a href="{GITHUB}/blob/main/GOVERNANCE.md">governance page</a> says who decides what, and there are no outside reviewers yet: you could be the first.</p>\n'
        "<h2>Start here</h2>\n"
        '<ul class="tagcloud">'
        f'<li><a href="{GITHUB}/blob/main/docs/FIRST_PR.md">Your first pull request, in ten minutes</a></li>'
        f'<li><a href="{GITHUB}/blob/main/docs/ARCHITECTURE.md">A one-page map of the code</a></li>'
        f'<li><a href="{GITHUB}/blob/main/CONTRIBUTORS.md">Everyone whose pull request has been merged</a></li>'
        "</ul>\n"
        "<h2>Looking elsewhere too?</h2>\n"
        '<p>GitHub keeps a starter list for most repositories at the address ending <code>/contribute</code>; '
        'the one for <a href="https://github.com/mrdoob/three.js/contribute">three.js itself</a> is a good place to look if you want to work on the library rather than on something built with it.</p>\n')
    page = Page(path="first-pull-request/index.html", title=short, description=desc, body=body, og_title=short)
    page.jsonld = [webpage(host, page, [("Your first pull request", "")])]
    page.share = Spec(key="first-pull-request/index", name="Your first pull request", number="in a three.js space project", caption="Contribute", kind="plain",
                      colour="#ff9f43", alt="Rings and a dot, captioned Your first pull request.")
    return page


# The Lab simulators that teach one of the three topics, by folder under site/lab/. The one-line answer is each
# simulator's own description, read from its page at build time, so the two cannot disagree.
CLASSROOM_SIMS = [
    ("Moon phases and eclipses", ["moon-phases-from-above", "two-eclipses-one-geometry", "sun-and-moon-look-the-same-size", "venus-phases-galileos-proof"]),
    ("Tides", ["two-tides-not-one", "the-moon-spins-to-match", "the-moon-drifts-away"]),
    ("Orbits", ["kepler-equal-areas", "keplers-third-law-race", "orbit-zoo-height-sets-the-lap-time", "one-launch-four-orbit-shapes", "orbit-painter"]),
]


def lab_sim(slug: str) -> tuple[str, str]:
    """A Lab simulator's name and one-line description, from its own page."""
    html = (ROOT / "site" / "lab" / slug / "index.html").read_text(encoding="utf-8")
    t = re.search(r"<title>([^<|]*)", html)
    d = re.search(r'name="description" content="([^"]*)"', html)
    if not t or not d:
        raise SystemExit(f"seo_pages: site/lab/{slug}/index.html has no title or description to list")
    return html_lib.unescape(t.group(1).strip()), html_lib.unescape(d.group(1).strip())


def classroom_sims_page(host: str) -> Page:
    """For a teacher looking for browser simulators of moon phases, tides and orbits: which Lab pages teach which."""
    short = "Simulators for moon phases, tides and orbits, in a browser"
    n = sum(len(slugs) for _, slugs in CLASSROOM_SIMS)
    desc = (f"{n} free interactive simulators to teach moon phases, eclipses, tides and orbits. "
            "Each opens in a browser, with no account, no install and no advertising.")
    sections = ""
    for topic, slugs in CLASSROOM_SIMS:
        items = "".join(f'<li><a href="../lab/{esc(s)}/index.html">{esc(name)}</a>: {esc(line)}</li>'
                        for s, (name, line) in ((s, lab_sim(s)) for s in slugs))
        sections += f"<h2>{esc(topic)}</h2>\n<ul>{items}</ul>\n"
    body = (
        '<p class="micro">For teachers</p>\n<h1>Interactive simulators to teach moon phases, tides and orbits</h1>\n'
        f'<p class="lead">The Space Radar Lab has {n} small simulators for these three topics. Each opens in a web browser on a phone, '
        "tablet or computer, with no account, no install and no advertising, and each shows one idea you can change and watch.</p>\n"
        '<div class="cta"><a class="live" href="../lab/index.html">Open the Lab</a><p>Every simulator, on one page.</p></div>\n'
        f"{sections}"
        "<h2>In a classroom</h2>\n"
        "<p>Each simulator is one HTML file with no libraries, so it also runs from the offline copy described on "
        '<a href="../teachers/index.html">the page for teachers</a>, in a room with poor or no internet. '
        "The same page has present mode, a kiosk setup and five ten-minute lesson starters that use the 3D map.</p>\n"
        "<h2>Other free simulators</h2>\n"
        "<p>PhET at the University of Colorado Boulder has free simulations of gravity and orbits, and the University of "
        "Nebraska-Lincoln's astronomy education pages (NAAP) have a lunar phase simulator. Many teachers use them alongside these.</p>\n")
    page = Page(path="moon-phases-tides-orbits/index.html", title=short, description=desc, body=body, og_title=short)
    page.jsonld = [webpage(host, page, [("For teachers", "teachers/index.html"), ("Moon phases, tides and orbits", "")])]
    page.share = Spec(key="moon-phases-tides-orbits/index", name="Moon phases, tides and orbits", number=f"{n} simulators in a browser", caption="For teachers", kind="plain",
                      colour="#ff9f43", alt="Rings and a dot, captioned Moon phases, tides and orbits.")
    return page


def sources_rows() -> list[dict]:
    return yml("sources.yaml")["sources"]


def plural(n: int, one: str, many: str) -> str:
    return f"{n} {one if n == 1 else many}"


def sources_page(host: str, snapshot_index: dict | None) -> Page:
    """/sources/: every row of the registry, and the two numbers the site states about them.

    The numbers are count_facts.source_counts()'s: "sources" are the publishers of the rows in use,
    "feeds" those rows. The rows that are switched off are in neither, and in a table of their own.
    """
    rows = sources_rows()
    n = count_facts.source_counts()
    in_use = [r for r in rows if r.get("enabled", True) is not False]
    off = [r for r in rows if r.get("enabled", True) is False]
    snaps = (snapshot_index or {}).get("snapshots") or {}
    short = "Sources: where every number in Space Radar comes from"
    desc = (f"The {n['sources']} public sources Space Radar reads and their {plural(n['feeds'], 'feed', 'feeds')}, each with its licence, "
            "the page that states it, and the day the terms were recorded.")

    def row_html(r: dict, used: bool) -> str:
        saved = (snaps.get(r["id"]) or {}).get("fetched_at") if used else None
        if used:
            last = f'<td data-slot="source-read" data-source="{esc(r["id"])}">{esc(date_words(saved[:10]) if saved else "when the page opens")}</td>'
        else:
            last = "<td>Not read: switched off</td>"
        return (f'<tr id="{esc(r["id"])}"><td><strong>{esc(r["id"])}</strong><br><span class="dim">{esc(r["attribution"])}</span><br><span class="dim">Source: {esc(r["publisher"])}</span></td>'
                f'<td>{esc(r["licence"])}</td><td><a href="{esc(r["terms_url"])}" rel="nofollow">terms</a></td>'
                f'<td>{esc(date_words(r["terms_recorded"]))}</td>{last}</tr>')

    head = "<thead><tr><th>Source</th><th>Licence</th><th>Terms</th><th>Terms recorded</th><th>Saved copy last read</th></tr></thead>"
    named = ", ".join(f"{esc(name)} ({plural(k, 'feed', 'feeds')})" for name, k in n["publishers"].items())
    not_in_use = ""
    if off:
        not_in_use = (
            "<h2>Not in use</h2>\n"
            f"<p>{plural(len(off), 'more row of the registry is', 'more rows of the registry are')} switched off: nothing is fetched from "
            f"{'it' if len(off) == 1 else 'them'}, nothing of {'its' if len(off) == 1 else 'theirs'} is saved or served, and "
            f"{'it is' if len(off) == 1 else 'they are'} counted in neither number above. "
            f"{'It stays' if len(off) == 1 else 'They stay'} listed so that the reason stays readable in the registry.</p>\n"
            f'<div class="tbl__s"><table>\n{head}\n<tbody>\n{chr(10).join(row_html(r, False) for r in off)}\n</tbody></table></div>\n')
    body = (
        '<p class="eyebrow">Sources</p>\n<h1>Where every number comes from</h1>\n'
        f'<p class="lead">Space Radar reads {plural(n["feeds"], "feed", "feeds")} from {n["sources"]} public sources. A source is a publisher; '
        "a feed is one address of theirs that is read. Each row below is a feed, a row of the registry this page is built from "
        "(<code>registry/sources.yaml</code>): the licence is the publisher's terms as the project recorded them, and the date is the day they were first written into "
        f'<a href="{GITHUB}/blob/main/CREDITS.md">CREDITS.md</a>.</p>\n'
        f"<p>The sources: {named}.</p>\n"
        "<h2>Where the data comes from</h2>\n"
        "<p>A small job of ours (<code>harvest/</code> in the repository) runs every hour. It reads each feed below from its publisher and keeps "
        "a copy on this site, which is why a visitor whose address a publisher refuses still sees the satellites. "
        "Your browser reads <strong>our copy first</strong>, and shows it at once. It asks the publisher itself only when our copy is older than the time it promised, "
        "or when there is none; a newer answer then replaces it. If the job could not reach a publisher, we go on showing the last good copy "
        "from it, with its age, until a newer one arrives: a failed read never replaces good data with an error. If neither our copy nor the "
        "publisher can be reached, the browser shows the copy it kept from your last visit. A few publishers do not let a page on another site read them at all, "
        "or their terms say a visitor's browser must not; for those our copy is the only way, and without it the app says it could not look.</p>\n"
        f'<div class="tbl__s"><table>\n{head}\n'
        f"<tbody>\n{chr(10).join(row_html(r, True) for r in in_use)}\n</tbody></table></div>\n"
        '<p class="dim">"Saved copy last read" is the day this site\'s harvester last fetched the source, taken from the saved copy\'s index when the page opens; '
        "it is not the day the terms were read. Where a licence says \"no licence stated\", that is the answer, and the project treats it as no permission to redistribute beyond what the credits say.</p>\n"
        f"{not_in_use}"
        # b200-f4-cards: begin (forge #151: the one place a visitor's browser asks a third party for words, and what it sends)
        "<h2>Asked by your browser when you open a card</h2>\n"
        "<p>A card whose object has no words of ours shows the opening of its Wikipedia article and the article's picture, marked "
        "<strong>From Wikipedia</strong>, quoted and not checked by us. For about a hundred well-known objects that text is our own copy, made when the "
        "site was built. For any other card, opening its <em>About it</em> asks Wikipedia (<code>wikipedia.org</code>, in your language when an article "
        "exists, else in English, and the card says so) and Wikimedia Commons (<code>commons.wikimedia.org</code>, <code>thumb.wikimedia.org</code>) "
        "for that one article and its picture. Nothing else is asked, and only then: no request is made before you open the section. "
        "The requests carry no cookie in either direction and no referrer, so Wikipedia is told which article was asked for, as for any visitor, "
        "but not by which page; your address reaches the Wikimedia Foundation as it would on their own site "
        '(<a href="https://foundation.wikimedia.org/wiki/Policy:Privacy_policy" rel="nofollow">their privacy policy</a>). '
        "Answers are kept in your browser for the visit. Text: Wikipedia contributors, CC BY-SA 4.0; each picture under the licence its Commons page gives, "
        "printed under it. <strong>Read aloud</strong> on a card uses your device's own voice: nothing is recorded and nothing is sent.</p>\n"
        # b200-f4-cards: end
        "<h2>Everything else</h2>\n"
        f'<p>The libraries, textures, 3D models, photographs, sounds and fonts, each with its licence, are in <a href="{GITHUB}/blob/main/CREDITS.md">CREDITS.md</a>, '
        "which a test holds to the registries line by line.</p>\n")
    page = Page(path="sources/index.html", title=short, description=desc, body=body, og_title=short, live="sources")
    page.jsonld = [webpage(host, page, [("Sources", "")], page_type="CollectionPage")]
    page.share = Spec(key="sources/index", name="Where every number comes from", number=f"{n['sources']} public sources", caption="Sources", kind="plain",
                      colour="#9ec3ff", alt="Rings and a dot, captioned Where every number comes from.")
    return page


def accuracy_page(host: str) -> Page:
    short = "How accurate is Space Radar? Measured or modelled"
    desc = "Every drawing is measured, modelled or illustrative and says which. How a position is worked out, how old it is, and how exoplanets are labelled."
    body = (
        '<p class="eyebrow">Accuracy</p>\n<h1>How accurate is Space Radar?</h1>\n'
        '<p class="lead">Everything drawn is measured, modelled or illustrative, and says which. This page says what each word means and what we do when we are wrong.</p>\n'
        "<h2>The three words</h2>\n"
        '<p><span class="badge measured">measured</span> A position worked out from a publisher\'s data of a stated age: a satellite from its orbital elements, '
        "a planet from the ephemeris. The age is part of the number, and a card says \"Position propagated from elements 6 days old\".</p>\n"
        '<p><span class="badge computed">modelled</span> Computed from physics or a fitted orbit, with the error measured where we could: a probe\'s orbit continued from its last '
        "published state, the habitable zone of a star, the temperature of a bare ball at some distance.</p>\n"
        '<p><span class="badge imagined">illustrative</span> A picture built to explain: the spiral of the Milky Way, a procedural satellite shape, the colour of a planet nobody has seen.</p>\n'
        "<h2>The exoplanet rule</h2>\n"
        "<p>Nobody has seen the surface of a planet of another star. What is known is its size, its orbit, sometimes its mass, and by which method it was found. "
        "So on every exoplanet page the size, the period and the method are the Archive's (NASA Exoplanet Archive), anything we work out is marked computed, "
        "and <strong>the picture is an artist's impression</strong>: its colour, clouds and land are imagined, said on the page and printed on the share picture. "
        "\"Habitable zone\" is said only for the band we compute (Kopparapu et al. 2014) and always with the word computed; it says where liquid water could be possible on a rocky world's surface, "
        "never that anything lives there.</p>\n"
        "<h2>Where a number can be wrong</h2>\n"
        "<ul>\n<li>A satellite's position is as old as its elements. After a week a low satellite such as the station can be minutes of travel from where the map draws it.</li>\n"
        "<li>Distances and sizes are sometimes changed so that a thing can be seen at all (satellites are drawn larger than life); the card or the picture says so.</li>\n"
        "<li>Where we could not look, the card says \"could not look\" or leaves the line out. A guess is never shown as a reading.</li>\n</ul>\n"
        "<h2>When we get it wrong</h2>\n"
        f'<p>Tell us with <a href="{ACCURACY_FORM}">the form for a wrong number, name or position</a> {ON_GITHUB}. Getting it right matters more to this project than anything else. '
        "<strong>There is no separate corrections log yet.</strong> What exists is the project's public history: "
        f'<a href="{GITHUB}/blob/main/CHANGELOG.md">the changelog</a>, which records changes of facts under its fixes, and every commit and issue on '
        f'<a href="{GITHUB}">GitHub</a>. A page that lists each correction, with its date, is a task for the project, not something to pretend we already have.</p>\n'
        '<p><a href="../sources/index.html">Where every number comes from</a></p>\n')
    page = Page(path="accuracy/index.html", title=short, description=desc, body=body, og_title=short)
    page.jsonld = [webpage(host, page, [("Accuracy", "")])]
    page.share = Spec(key="accuracy/index", name="How accurate is Space Radar?", number="measured, modelled, illustrative", caption="Accuracy", kind="plain",
                      colour="#9ad1a5", alt="Rings and a dot, captioned How accurate is Space Radar?")
    return page


# --- teachers ---------------------------------------------------------------------------------------------

# PhET and Solar System Scope as each one's own pages said on this day; the section below names the day.
OTHERS_READ = "9 November 2026"
PHET_ABOUT = "https://phet.colorado.edu/en/about"
PHET_SIMS = [("gravity-and-orbits", "Gravity and Orbits"), ("keplers-laws", "Kepler's Laws"), ("my-solar-system", "My Solar System")]
SSS_HOME = "https://www.solarsystemscope.com/"
SSS_EMBED = "https://www.solarsystemscope.com/embed"


def teachers_compare() -> str:
    """/teachers/'s part that answers the two classroom questions in their own words, beside PhET and Solar System Scope, from their own pages."""
    links = [f'<a href="https://phet.colorado.edu/en/simulations/{slug}">{esc(name)}</a>' for slug, name in PHET_SIMS]
    phet_sims = ", ".join(links[:-1]) + " and " + links[-1]
    return (
        "<h2>Next to PhET and Solar System Scope</h2>\n"
        "<p>Two questions teachers ask, in their own words. The usual answers are PhET and Solar System Scope, and both are good: here is what each does, so you can pick.</p>\n"
        "<h3>A 3D solar system model for the classroom that works offline, with no login and no install</h3>\n"
        f'<p><a href="{SSS_HOME}">Solar System Scope</a> is a 3D model of the Solar System. Its site says the online version is free and runs in the browser on a desktop computer with WebGL, '
        f'that it can be <a href="{SSS_EMBED}">embedded in your own web page</a> with an iframe, and that the version that works offline is a paid desktop download (USD 9.80), and that there is also a mobile app.</p>\n'
        "<p>Space Radar is free and open source, needs no account, and runs offline from the zip above: nothing is installed except Python 3 to serve the folder, which most Macs and Linux machines already have. "
        'It shows where things are for the moment on the clock: the planets, <a href="../satellites/index.html">the satellites and the space station</a>, the nearest stars, '
        "and narrated trips you can run in present mode. It can be embedded too: press Share, then Embed, for the <code>&lt;iframe&gt;</code> "
        f'(<a href="{GITHUB}/blob/main/docs/EMBEDDING.md">docs/EMBEDDING.md</a>).</p>\n'
        "<h3>Interactive space simulators in the browser to teach moon phases, tides and orbits</h3>\n"
        f'<p><a href="{PHET_ABOUT}">PhET</a>, from the University of Colorado, makes free simulations that it says are research-based and tested with students in interviews and classrooms, '
        f"and its site offers them in many languages, to run online or download. For orbits and the law of gravity behind them, {phet_sims} are the ones to know. "
        "Space Radar's simulators are newer, in English, and have not been tested with students the way PhET's are.</p>\n"
        '<p>What <a href="../lab/index.html">Space Radar\'s Lab</a> adds is one small simulator per idea, in one page each, including '
        '<a href="../lab/moon-phases-from-above/index.html">the Moon\'s phases seen from above</a>, <a href="../lab/two-tides-not-one/index.html">why there are two tides, not one</a> and '
        '<a href="../lab/kepler-equal-areas/index.html">Kepler\'s equal areas</a>, and every one of them sits beside the live 3D map and the trips.</p>\n'
        f'<p>What this section says about PhET and Solar System Scope was read on {OTHERS_READ} from their own pages, linked above. If it is out of date, '
        f'<a href="{ACCURACY_FORM}">tell us</a> {ON_GITHUB} and it will be corrected. Space Radar is not part of, and not endorsed by, either.</p>\n')

LESSONS = [
    ("moon-phases", "Why the Moon changes shape",
     "Ask: where do you think the shadow on the Moon comes from? Then fly the trip and watch the Moon's month from space, then from your street. "
     "Stop on each phase and ask which way the Sun is. Finish by asking what a person standing on the Moon would see of the Earth in each phase."),
    ("a-year-in-a-minute", "How long is a year on another world?",
     "Ask: how long does the Earth take to go round the Sun? Run a year in a minute and count how many times each inner planet laps the Earth. "
     "Ask whose year is shortest and why a planet closer to the Sun moves faster."),
    ("outer-solar-system", "How big is the Solar System?",
     "Ask for a guess in minutes of travel at the speed of light to the Sun, to Jupiter, to Neptune. Fly out past Jupiter and compare the guesses with the distances on each card."),
    ("travel-to-exoplanets", "How do we know planets of other stars exist?",
     "Ask what you would need to see to know a planet is there if the star is far too bright. Fly to the planets of other stars and, at each card, ask which numbers are measured "
     "and which the picture only imagines (the pictures are artists' impressions)."),
    ("satellites-and-junk", "What is orbiting above our heads?",
     "Ask how many things are in orbit. Fly the trip from the working satellites to the ring that stands still and the junk, and ask what it would take to keep orbits tidy."),
]


def teachers_page(host: str, tours: dict, reels: dict, url_keys: list[str]) -> Page:
    short = "Free 3D solar system for the classroom, works offline"
    desc = "Space Radar in a classroom or a museum: no account needed, no advertising, present mode, a kiosk setup, an offline copy and five ten-minute lesson starters."
    for tid, *_ in LESSONS:
        if tid not in tours:
            raise SystemExit(f"seo_pages: the lesson trip {tid} is not a trip of registry/tours.yaml")
    lessons = "".join(
        f'<li><h3>{i}. {esc(title)}</h3><p>{esc(text)}</p><p><a href="../#trip={esc(tid)}&amp;present=1">Start the trip in present mode: {esc(tours[tid])}</a></p></li>'
        for i, (tid, title, text) in enumerate(LESSONS, start=1))
    reel_rows = "".join(
        f"<tr><td><code>#ambient={esc(r['id'])}</code></td><td>{esc(r['title'])}: {esc(r['blurb'])}</td><td>about {r['minutes']} min, {len(r['trips'])} trips</td></tr>"
        for r in reels["reels"])
    body = (
        '<p class="eyebrow">For teachers</p>\n<h1>Space Radar in the classroom</h1>\n'
        '<p class="lead">A free 3D map of the Solar System, the satellites above you and the stars beyond, in a browser: no account to make, nothing to install, '
        "no advertising, and it works with no internet from a copy you download once.</p>\n"
        '<div class="cta"><a class="btn btn--map" href="../">Open it now</a><p>Or take it offline: three steps below.</p></div>\n'
        "<h2>What it needs</h2>\n"
        "<p>A computer from the last eight years or so, with Chrome, Edge, Firefox or Safari. No login, no licence key, no personal data in any request: nobody is tracked. "
        "To run a copy offline, Python 3 (most Macs and Linux machines have it) to serve a folder.</p>\n"
        "<h2>A running offline copy in three steps</h2>\n"
        "<ol class=\"steps\">\n"
        f'<li><strong>Download</strong> <code>space-radar-&lt;version&gt;.zip</code> from <a href="{GITHUB}/releases/latest">the Releases page</a> and unzip it. The zip already holds a saved copy of the data.</li>\n'
        "<li><strong>Serve</strong> it: open a terminal in the unzipped folder and run <code>python3 -m http.server 8177 --directory site</code> (Windows: <code>py</code> instead of <code>python3</code>).</li>\n"
        "<li><strong>Open</strong> <code>http://localhost:8177</code> in the browser. After that first visit it starts again with the server stopped.</li>\n</ol>\n"
        f'<p>The whole guide, with a school server, a USB stick and what works with no network, is <a href="{GITHUB}/blob/main/docs/RUN_LOCALLY.md">docs/RUN_LOCALLY.md</a>. '
        "The saved data is as old as the day the zip was made, and every card says so: tell the class that a satellite's position drifts after a week or two.</p>\n"
        "<h2>Present mode</h2>\n"
        "<p>One trip for a room: the panels go, each stop's words are set large enough to read from the back, and whoever holds the clicker decides when to go on. "
        "Add <code>&amp;present=1</code> to a trip's link, or press Present on the trip's first card; <code>present=auto</code> lets it move on by itself.</p>\n"
        "<pre><code>http://localhost:8177/#trip=moon-phases&amp;present=1\nhttp://localhost:8177/#trip=mars-where-we-have-driven&amp;present=auto</code></pre>\n"
        '<div class="tbl__s"><table><thead><tr><th>Key</th><th>What it does</th></tr></thead><tbody>'
        "<tr><td><code>→</code> <code>Page Down</code> <code>Space</code></td><td>Next stop (a presenter's clicker sends these)</td></tr>"
        "<tr><td><code>←</code> <code>Page Up</code></td><td>Previous stop</td></tr>"
        "<tr><td><code>F</code></td><td>Full screen, and out of it</td></tr>"
        "<tr><td><code>A</code></td><td>Move on by itself, or wait for you again</td></tr>"
        "<tr><td><code>P</code></td><td>Pause and resume</td></tr>"
        "<tr><td><code>M</code> <code>V</code></td><td>Sound on and off; the voice on and off</td></tr>"
        "<tr><td><code>Esc</code></td><td>Leave the trip</td></tr></tbody></table></div>\n"
        "<h2>A screen nobody is standing at: the kiosk</h2>\n"
        "<p>For a corridor, a lobby, a museum wall or an observatory's waiting room, add <code>#ambient=1</code> to the address and Space Radar plays its trips one after another, "
        "with the words of each stop as captions, until somebody takes the controls (any key or touch; two minutes after the last one it goes back to its reel).</p>\n"
        f'<div class="tbl__s"><table><thead><tr><th>Address</th><th>What plays</th><th>One lap</th></tr></thead><tbody>{reel_rows}'
        "<tr><td><code>#ambient=moon-landings,the-sun-today,black-holes</code></td><td>Your own list of trips, in your order</td><td></td></tr></tbody></table></div>\n"
        "<p>Add to the address (each key is read by the app's own link reader):</p>\n"
        '<div class="tbl__s"><table><thead><tr><th>Parameter</th><th>What it does</th></tr></thead><tbody>'
        "<tr><td><code>&amp;shuffle=1</code></td><td>A new order every lap</td></tr>"
        "<tr><td><code>&amp;sound=1</code></td><td>Ask for sound (a browser needs one key press); <code>&amp;sound=0</code> keeps it silent</td></tr>"
        "<tr><td><code>&amp;voice=0</code></td><td>Music only: no narrator</td></tr>"
        "<tr><td><code>&amp;captions=0</code></td><td>No words on screen (only sensible with the voice on)</td></tr>"
        "<tr><td><code>#autopilot=</code></td><td>The same key as <code>#ambient=</code>, under another name</td></tr></tbody></table></div>\n"
        "<p>Start Chrome as a kiosk (quit it completely first):</p>\n"
        '<pre><code>chrome --kiosk --no-first-run --autoplay-policy=no-user-gesture-required "http://localhost:8177/#ambient=lobby"</code></pre>\n'
        "<p><code>--kiosk</code> is full screen with no address bar. <code>--autoplay-policy=no-user-gesture-required</code> lets sound start with nobody there; leave it out for a silent screen. "
        "The program is <code>chrome.exe</code> on Windows, <code>/Applications/Google Chrome.app/Contents/MacOS/Google Chrome</code> on a Mac, and <code>chromium</code> on Linux. "
        "A stop that fails to arrive is skipped, a trip that fails twice is left for the next, and the page reloads itself after twelve hours between two trips.</p>\n"
        "<h2>Five ten-minute lesson starters</h2>\n"
        "<p>Each pairs a question with one trip, started in present mode.</p>\n"
        f'<ul class="cards">{lessons}</ul>\n'
        '<p>For moon phases, tides and orbits there are also <a href="../moon-phases-tides-orbits/index.html">small simulators in the Lab</a>.</p>\n'
        "<h2>Accessibility</h2>\n"
        "<ul>\n"
        "<li>Every control can be reached and used from the keyboard, with a visible focus ring, and every control has a name a screen reader announces.</li>\n"
        "<li>Touch targets are at least 44 px on a phone or tablet.</li>\n"
        "<li>The words of every trip stop are on screen as captions, so a room does not need sound; the narrator can be turned off.</li>\n"
        "<li>Motion calms when the system asks for reduced motion (<code>prefers-reduced-motion</code>).</li>\n"
        "<li>The 3D scene is a canvas and is not described to a screen reader; the cards and trip words beside it are text. Say so to a student who relies on one, and tell us what would help.</li>\n</ul>\n"
        f"{teachers_compare()}"
        f"{teachers_paying()}"
        + subscribe_form("../", f"{host}/teachers/index.html", form_id="updates", title="New trips and simulators, by email", variant="card",
                         text="News of the map's new trips, simulators and features, and the sky's coming events, worth a lesson. "
                              "Pick the lists you want; leave in one click.") + "\n"
        "<h2>Tell us how it went</h2>\n"
        f'<p>A lesson, a museum screen, a club night: <a href="{CLASSROOM_FORM}">tell us how it went</a> {ON_GITHUB}: a short form, what you did, what worked, what did not. '
        "It is how this page gets better.</p>\n")
    # b200-f6-learn: begin -- forge #159, #160, #161: the Lab by age, the paper models and the daily challenges
    body = body.replace("<h2>Accessibility</h2>", f"{learn_sections()}<h2>Accessibility</h2>", 1)
    # b200-f6-learn: end
    foot = f"<p>The keys and parameters on this page are read from the app's own link reader (tests/test_seo_pages.py holds them to it). Licence: {esc(licence_name())}.</p>\n"
    page = Page(path="teachers/index.html", title=short, description=desc, body=body, foot=foot, og_title=short)
    page.jsonld = [webpage(host, page, [("For teachers", "")], page_type="WebPage", extra={"about": {"@id": f"{host}/teachers/index.html#resource"}}),
                   {"@type": "LearningResource", "@id": f"{host}/teachers/index.html#resource", "name": "Space Radar in the classroom: a 3D solar system and satellite map",
                    "description": desc, "learningResourceType": ["interactive resource", "lesson plan"], "educationalUse": "Instruction",
                    "audience": {"@type": "EducationalAudience", "educationalRole": "teacher"}, "isAccessibleForFree": True, "inLanguage": "en",
                    "teaches": ["Phases of the Moon", "The scale of the Solar System", "Orbits and years", "How exoplanets are found", "Satellites in orbit"],
                    "license": "https://opensource.org/licenses/MIT", "url": f"{host}/teachers/index.html",
                    "hasPart": [{"@type": "LearningResource", "name": t, "url": f"{host}/t/{tid}.html", "learningResourceType": "lesson plan", "timeRequired": "PT10M"}
                                for tid, t, _ in LESSONS]}]
    page.share = Spec(key="teachers/index", name="Space Radar in the classroom", number="free, offline, no account", caption="For teachers", kind="plain",
                      colour="#9ad1a5", alt="Rings and a dot, captioned Space Radar in the classroom.")
    return page


# b200-f6-learn: begin -- forge #159, #160, #161
LAB_BANDS = [("7-11", "Ages 7 to 11 (US grades 2-5, KS2)"), ("11-14", "Ages 11 to 14 (grades 6-8, KS3, Years 7-9)"),
             ("14-16", "Ages 14 to 16 (grades 9-10, GCSE, Years 10-11)"), ("16-18", "Ages 16 to 18 (A level, IB Diploma)"), ("18+", "University")]


def learn_sections() -> str:
    """/teachers/'s part for the Lab by age (registry/lab-levels.yaml), the paper models (/print/) and the daily challenges."""
    import gen_lab_index  # the Lab's own reader of its simulators' heads

    rows = (yml("lab-levels.yaml") or {}).get("labs") or {}
    sims = {s["slug"]: s for s in gen_lab_index.simulators()}
    bands = []
    for band, label in LAB_BANDS:
        mine = sorted((s for slug, s in sims.items() if band in [str(b) for b in (rows.get(slug) or {}).get("band") or []]), key=lambda s: s["title"].lower())
        if not mine:
            continue
        links = ", ".join(f'<a href="../lab/{esc(s["slug"])}/index.html">{esc(s["title"])}</a>' for s in mine)
        bands.append(f'<li><strong>{esc(label)}</strong>: {len(mine)} simulators (<a href="../lab/index.html#band={esc(band)}">the list for this age</a>). {links}.</li>')
    games = "".join(f'<li><a href="../#play={g}">{t}</a>: {d}</li>' for g, t, d in [
        ("find-earth", "Find Earth", "from the Local Group down to our planet in four steps of the real map, with ten picks"),
        ("which-world", "Which world is this?", "a close-up of a real map, three rounds"),
        ("guess-distance", "Guess the distance", "three deep-sky objects with measured distances, and where each number comes from")])
    return ("<h2>The Lab by age and curriculum</h2>\n"
            f"<p>{len(sims)} one-page simulators, each tagged with an age band and with the NGSS (US), England's KS3, GCSE physics (AQA 8463) and IB Physics "
            "statements it shows. On <a href=\"../lab/index.html\">the Lab's list</a> choose an age or a code, for example "
            "<a href=\"../lab/index.html#band=11-14&amp;q=gravity\">ages 11 to 14, gravity</a> or "
            "<a href=\"../lab/index.html#code=gcse:4.8.1.3\">GCSE 4.8.1.3, orbital motion</a>. Every simulator links to the place in the 3D map where its idea "
            "can be seen. A tag says a simulator shows an idea a statement asks for, not that it covers the statement.</p>\n"
            f'<ul class="levels">{"".join(bands)}</ul>\n'
            "<h2>Paper models to print</h2>\n"
            "<p>A paper globe of every world the map has a real surface map for, a Moon-phase wheel, a distance-ladder strip and a fold-up James Webb Space Telescope, one page each, "
            'with the map\'s credit and a code that opens that world in the 3D map: <a href="../print/index.html">the paper models</a>.</p>\n'
            "<h2>A one-minute challenge to start a lesson</h2>\n"
            "<p>The same three puzzles for everyone each day (the day is UTC), with no account; the score stays in the browser, and a pupil can paste "
            f"a short grid of the result.</p>\n<ul>{games}</ul>\n")


# b200-f6-learn: end


def teachers_paying() -> str:
    """The paragraph on /teachers/ for a school or a museum that wants to pay; nothing until the fund exists."""
    if not support_url():
        return ""
    return ("<h2>If your school or museum wants to pay</h2>\n"
            "<p>You never have to: Space Radar is free for every classroom and every screen, and nothing on this page needs a payment. "
            "If your budget has a line for software you use, you can pay into the project's public fund and ask for an invoice there. "
            f'Every payment and every expense is public. <a href="../support/index.html">How the money is held and spent</a>.</p>\n')


# --- support -----------------------------------------------------------------------------------------------

def support_page(host: str) -> list[Page]:
    """Where money for the project goes (internal growth decision D-75): gifts from people, invoiced payments from
    schools and museums, all public. No page at all until registry/support.yaml names the fund."""
    url = support_url()
    if not url:
        return []
    short = "Support Space Radar: a public fund, the map stays free"
    desc = ("Space Radar is free and open source and stays that way. Gifts and invoiced payments go to a public "
            "Open Collective fund where every payment and expense can be read.")
    body = (
        '<p class="eyebrow">Support</p>\n<h1>Support Space Radar</h1>\n'
        '<p class="lead">Space Radar is free and open source, and the whole map stays that way: no account needed, no adverts. '
        "Money is never a condition for using any part of it.</p>\n"
        f'<div class="cta"><a class="btn btn--map" href="{esc(url)}" rel="noopener">Open the fund</a><p>On Open Collective, hosted by Open Source Collective.</p></div>\n'
        "<h2>Where the money goes</h2>\n"
        "<p>Into one public fund on Open Collective. Open Source Collective holds the money as the fiscal host; the project spends it by submitting expenses, "
        "and every payment in and every expense out is listed on the fund's page for anyone to read.</p>\n"
        "<h2>Two ways to pay</h2>\n"
        "<ul>\n"
        "<li><strong>A gift from you.</strong> Once or every month, any amount, on the fund's page.</li>\n"
        "<li><strong>A school, a museum or a planetarium.</strong> If your budget pays for software you use, pay into the same fund and ask for an invoice there. "
        'It buys nothing extra: the <a href="../teachers/index.html">classroom and kiosk set-up</a> is the same for everyone.</li>\n'
        "</ul>\n"
        "<h2>Help that is not money</h2>\n"
        f'<p>A star on <a href="{GITHUB}">GitHub</a>, a <a href="{ACCURACY_FORM}">data-accuracy report</a> {ON_GITHUB} with a source, or a '
        '<a href="../first-pull-request/index.html">first pull request</a> helps as much.</p>\n')
    page = Page(path="support/index.html", title=short, description=desc, body=body, og_title=short)
    page.jsonld = [webpage(host, page, [("Support", "")])]
    page.share = Spec(key="support/index", name="Support Space Radar", number="free, with a public fund", caption="Support", kind="plain",
                      colour="#ffd166", alt="Rings and a dot, captioned Support Space Radar.")
    return [page]


# --- the build ---------------------------------------------------------------------------------------------

def url_keys() -> list[str]:
    """The keys the app's own link reader knows (site/js/ui/urlstate.js KEYS), for the teachers page's footnote and its test."""
    text = (ROOT / "site/js/ui/urlstate.js").read_text(encoding="utf-8")
    m = re.search(r"export const KEYS = \[([^\]]*)\]", text)
    return re.findall(r"'([a-z]+)'", m.group(1)) if m else []


def build_pages(host: str, objects: list[dict], today: str, snapshot_index: dict | None) -> list[Page]:
    """Every page of this module, as Page objects (the ISS pages replace the object page at its slug)."""
    counts = satellite_counts(snapshot_index)
    slugs = {o["slug"] for o in objects}
    by_slug = {o["slug"]: o for o in objects}
    iss = by_slug.get(ISS_SLUG)
    if iss is None:
        raise SystemExit("seo_pages: no object page for the International Space Station to make the answer page from")
    tours = {t["id"]: t["title"] for t in yml("tours.yaml")["tours"]}
    events = sky_events()
    pages: list[Page] = []
    pages += iss_pages(iss, host, counts, snapshot_index)
    pages += [starlink_page(host, counts, slugs, today), satellites_page(host, counts, slugs), planets_page(host, today), today_page(host, today)]
    pages += [events_index(events, host)] + [event_page(e, host, tours) for e in events]
    pages += [links_page(host)]
    pages += [leo_triplet_page(host, by_slug)]
    pages += [about_page(host), sources_page(host, snapshot_index), accuracy_page(host),
              teachers_page(host, tours, yml("autopilot.yaml"), url_keys()), eyes_page(host), first_pr_page(host),
              privacy_page(host), classroom_sims_page(host)]
    pages += support_page(host)
    sysl = seo_systems.pages(host, by_slug, today)
    pages += sysl
    pages += seo_families.pages(host)
    pages += seo_read.pages(host)
    # b200-f1-find: begin
    pages += seo_countries.pages(host)
    # b200-f1-find: end
    # b200-f6-learn: begin (print)
    pages += seo_print.pages(host)
    # b200-f6-learn: end
    # b200-f9-reach: begin
    pages += seo_reach.pages(host, counts)
    # b200-f9-reach: end
    pages += seo_ops.pages(host)  # research train (ops)
    # research train (catalogues): launch archive: begin
    import seo_launches  # noqa: E402  (the launch archive's pages, /launches/: scripts/seo_launches.py, forge #551)
    pages += seo_launches.pages(host)
    # research train (catalogues): launch archive: end
    # research train (catalogues): asteroids: begin
    import seo_neo  # noqa: E402  (the near-Earth asteroids' page, forge #560)
    pages += seo_neo.pages(host)
    # research train (catalogues): asteroids: end
    pages += seo_skyphoto.pages(host)
    import seo_comets  # noqa: E402  (comets by brightness, internal #668)
    pages += seo_comets.pages(host)
    import seo_starmap  # noqa: E402  (the nearest stars on stalks, internal #668)
    pages += seo_starmap.pages(host)
    import seo_tools  # noqa: E402  (the question pages: weight, age, distance, internal #676)
    pages += seo_tools.pages(host)
    return pages


def write_pages(pages: list[Page], out: Path, ctx: Ctx) -> None:
    for pg in pages:
        dest = out / pg.path
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(render(pg, ctx), encoding="utf-8")


def pages_dirs(pages: list[Page]) -> list[str]:
    """The directories deploy.sh syncs for these pages (o/ is synced by its own block)."""
    return sorted({Path(p.path).parts[0] for p in pages if len(Path(p.path).parts) > 1 and Path(p.path).parts[0] != "o"})


# --- share pictures for the object pages, and the one door build_seo.py uses ---------------------------------

NUMBER_LABELS = ("Diameter", "Distance", "Size", "Mass", "Surface temperature", "Turns once every", "One lap of the Sun", "Where")


def texture_for(world: str) -> tuple[str, str]:
    """(repo path, credit line) of the tier-0 map of a world, or ('', '')."""
    for row in yml("textures.yaml")["textures"]:
        if row.get("world") != world or row.get("slot") not in ("day", "map"):
            continue
        for f in row.get("files", []):
            if f.get("tier") == 0 and "{mm}" not in f["file"] and (ROOT / f["file"]).is_file():
                return f["file"], str(row.get("credit") or "")
    return "", ""


def object_spec(p: dict) -> Spec:
    number = ""
    byl = {f["label"]: f["value"] for f in p["facts"]}
    for label in NUMBER_LABELS:
        if label in byl:
            v = byl[label]
            number = f"{v} wide" if label == "Diameter" else f"{v} away" if label == "Distance" else v if label in ("Size", "Where") else f"{label.lower()}: {v}"
            break
    kind, texture, photo, credit = "plain", "", "", ""
    img = p.get("image")
    if img and (ROOT / "site" / img["file"]).is_file():
        kind, photo = "photo", f"site/{img['file']}"
        credit = " · ".join(x for x in (img.get("credit"), img.get("licence")) if x)
    elif p["klass"] == "world" or p["id"] in ("sun",):
        texture, credit = texture_for(p["id"])
        if texture:
            kind = "world"
    return Spec(key=f"o/{p['slug']}", name=p["name"], number=number, caption=p["klassLabel"], kind=kind, colour=p.get("colour") or "#9aa4b2",
                texture=texture, photo=photo, credit=credit, alt=img["alt"] if img else f"{p['name']}, {p['klassLabel']}, drawn by Space Radar.")


def build_extra(out: Path, host: str, objects: list[dict], today: str, snapshot_index: dict | None, share_mode: str = "auto") -> dict:
    """Everything this module adds to a build. `share_mode`: auto (draw when Pillow is there), off, require (refuse without).

    Returns {pages: [Page], replaced: {slug}, shares: {key: rel}, sitemap: [(path, lastmod)], index: {record id: slug},
             image_rows: [(page url, picture url, title)], drawn: bool}. Writes every page and picture under `out`.
    """
    import seo_share
    pages = build_pages(host, objects, today, snapshot_index)
    replaced = {p.path[2:-5] for p in pages if p.path.startswith("o/")}
    specs: dict[str, Spec] = {}
    for o in objects:
        if o["slug"] not in replaced:
            specs[f"o/{o['slug']}"] = object_spec(o)
    for pg in pages:
        if pg.share is not None:
            specs[pg.share.key] = pg.share
    drawn = False
    if share_mode != "off":
        if seo_share.available():
            seo_share.render_all(list(specs.values()), out)
            drawn = True
        elif share_mode == "require":
            raise SystemExit("build_seo: --require-share, and Pillow, fontTools and brotli are not all importable (pip install pillow fonttools brotli)")
        else:
            print("build_seo: Pillow, fontTools or brotli is missing: the pages keep their old share pictures (pip install pillow fonttools brotli to draw one per page)",
                  file=sys.stderr)
    shares = {k: s.rel for k, s in specs.items()} if drawn else {}
    ctx = make_ctx(host, shares)
    write_pages(pages, out, ctx)
    # internal #105: the calendar files beside the event pages (scripts/seo_calendar.py); the deploy sends them as text/calendar.
    events = sky_events()
    seo_calendar.write(out, calendar_entries(events, host), str(events[0]["checked_on"]) + "T00:00:00Z")
    # b200-f1-find: begin -- the country pages are two directories down (scripts/seo_countries.py relink says why)
    for pg in pages:
        if pg.path.startswith("country/") and pg.path.count("/") == 2:
            dest = out / pg.path
            dest.write_text(seo_countries.relink(dest.read_text(encoding="utf-8")), encoding="utf-8")
    # b200-f1-find: end
    # b200-f6-learn: begin (print) -- the sheets beside the page, when SR_PRINT=1 (the deploy; scripts/seo_print.py says why)
    seo_print.write(out)
    # b200-f6-learn: end
    # b200-f9-reach: begin -- the pack's JSON list and the sample stills, beside their pages
    seo_reach.write(out)
    # b200-f9-reach: end
    (out / "pages-dirs.txt").write_text("\n".join(pages_dirs(pages) + (["share"] if drawn else [])) + "\n", encoding="utf-8")
    index: dict[str, str] = {}
    for s in seo_systems.systems():
        index[f"star-{s['id']}"] = s["slug"]
        for pl in s["planets"]:
            index[pl["id"]] = s["slug"]
    sitemap = [(p.path, p.lastmod) for p in pages if p.in_sitemap and not p.path.startswith("o/")]
    sitemap_o = sorted(replaced)
    return {"pages": pages, "replaced": replaced, "specs": specs, "shares": shares, "sitemap": sitemap, "sitemap_o": sitemap_o, "index": index, "drawn": drawn,
            "ctx": ctx}


def main(argv: list[str]) -> int:
    print("seo_pages.py is built through scripts/build_seo.py --out DIR", file=sys.stderr)
    return 2


if __name__ == "__main__":
    from _cli import usage_if_asked

    usage_if_asked(__doc__)
    sys.exit(main(sys.argv[1:]))
