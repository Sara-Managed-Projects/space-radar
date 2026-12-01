#!/usr/bin/env python3
"""The question pages (internal #676): /weight-on-other-worlds/, /age-on-other-planets/, /how-far-are-the-planets/. Built by scripts/seo_pages.py.

Every number starts in registry/compare.yaml (NASA's Planetary Fact Sheets, with the day they were read). The table is the page and reads without a
script; site/js/pages/tools.js fills it again from what the visitor types (weight, birth date: never sent anywhere) or from the planets' places now
(Astronomy Engine, in the browser). The words are here so the languages carry them; the script holds none.
"""
from __future__ import annotations

import yaml

from seo_common import HEAD, ROOT, Page, esc, webpage
from seo_share import Spec

C_KM_S = 299_792.458
NAMES = {"sun": "The Sun", "mercury": "Mercury", "venus": "Venus", "earth": "Earth", "moon": "The Moon", "mars": "Mars", "jupiter": "Jupiter",
         "saturn": "Saturn", "uranus": "Uranus", "neptune": "Neptune", "pluto": "Pluto"}
SAMPLE_WEIGHT = 70
SAMPLE_AGE = 30
JUMP_M = 0.45


def doc() -> dict:
    return yaml.safe_load((ROOT / "registry/compare.yaml").read_text(encoding="utf-8"))


def weight(w: float, gravity: float, earth: float) -> float:
    """What a scale set on Earth would show on a world: the ratio of the two pulls."""
    return w * gravity / earth


def age(years: float, year_d: float, earth_year_d: float) -> float:
    return years * earth_year_d / year_d


def light_minutes(mkm: float) -> float:
    return mkm * 1e6 / C_KM_S / 60


def read_day(iso: str) -> str:
    y, m, d = (int(x) for x in iso.split("-"))
    months = "January February March April May June July August September October November December".split()
    return f"{d} {months[m - 1]} {y}"


def table(tid: str, heads: list[str], rows: list[tuple[str, dict, list[str]]]) -> str:
    th = "".join(f'<th scope="col">{h}</th>' for h in heads)
    out = []
    for world, data, cells in rows:
        at = "".join(f' data-{k}="{v}"' for k, v in data.items())
        tds = "".join(f'<td translate="no">{esc(c)}</td>' for c in cells)
        name = f'<span class="tool__n">{NAMES[world]}</span>'
        if "year" in data:  # the narrowest phones: the year moves behind the planet's name
            name += f'<details class="tool__yr"><summary>{NAMES[world]}</summary><p>Its year (Earth days)</p><p translate="no"><bdi>{data["year"]:.1f}</bdi></p></details>'
        out.append(f'<tr data-world="{world}"{at}><th scope="row">{name}</th>{tds}</tr>')
    return f'<div class="tbl__s"><table class="tool__t" id="{tid}"><thead><tr>{th}</tr></thead><tbody>{"".join(out)}</tbody></table></div>\n'


def make(host: str, path: str, title: str, desc: str, body: str, foot: str, name: str, number: str, colour: str) -> Page:
    head = HEAD.match(body).group(0)  # the page's own head band stays outside the tool, so it is laid out as every page's is
    page = Page(path=f"{path}/index.html", title=title, description=desc, body=f'{head}<div class="tool wide" data-tool="{path}">\n{body[len(head):]}</div>\n', og_title=title, foot=foot,
                extra_script='<link rel="stylesheet" href="../css/controls.css">\n<link rel="stylesheet" href="../css/tools.css">\n'
                             '<script type="module" src="../js/pages/tools.js"></script>\n')
    page.jsonld = [webpage(host, page, [(name, "")])]
    page.share = Spec(key=f"{path}/index", name=name, number=number, caption="Space Radar", kind="plain", colour=colour, alt=f"Rings and a dot, captioned {name}.")
    return page


def picture(label: str, caption: str, again: str = "") -> str:
    """The drawing above a table: the script fills it from the table's numbers; hidden until it can."""
    b = f'<button type="button" class="ui-btn ui-btn--secondary" id="tool-again">{again}</button>\n' if again else ""
    return (f'<figure class="tool__fig" id="tool-fig" hidden><canvas class="tool__cv" id="tool-cv" role="img" aria-label="{label}"></canvas>\n'
            f'<figcaption>{caption}</figcaption>{b}</figure>\n')


def jump_m(gravity: float, earth: float, height: float = JUMP_M) -> float:
    """How high a jump that rises `height` on Earth goes on another world, from the same push-off speed."""
    return height * earth / gravity


def cta(words: str, href: str = "../") -> str:
    return f'<div class="cta"><a class="btn btn--map" href="{href}">{words}</a><p>Free, with no account and no advertising.</p></div>\n'


def pages(host: str) -> list[Page]:
    d = doc()
    rows = d["bodies"]
    day = read_day(str(d["read"]))
    by = {r["world"]: r for r in rows}
    g0, y0 = by["earth"]["gravity"], by["earth"]["year_d"]
    sheets = ('<a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/">NASA\'s Planetary Fact Sheets</a> (NSSDCA, David R. Williams), '
              f"read on {day}.")

    w_rows = [(r["world"], {"g": r["gravity"]}, [f'{weight(SAMPLE_WEIGHT, r["gravity"], g0):.1f}', f'{r["gravity"]:.2f}']) for r in rows]
    weight_page = make(
        host, "weight-on-other-worlds", "What would you weigh on other worlds?",
        "Type your weight and see what the same scale would show on the Moon, Mars, Jupiter, Pluto and even the Sun, with the pull of each world.",
        '<p class="eyebrow">Gravity</p>\n<h1>What would you weigh on other worlds?</h1>\n'
        '<p class="lead">Your body stays the same, but each world pulls on it differently. This is what your own bathroom scale would show there.</p>\n'
        '<div class="tool__in"><label for="tool-weight">Your weight on Earth, in kilograms or pounds</label>\n'
        f'<div class="ui-field"><input class="ui-field__in" id="tool-weight" type="number" inputmode="decimal" min="1" max="1000" step="any" value="{SAMPLE_WEIGHT}" autocomplete="off" translate="no"></div>\n'
        '<p class="dim" id="tool-bad" role="status" hidden>Type a number from 1 to 1000.</p>\n'
        '<p class="dim">The answer is in the unit you type. The number stays in your browser.</p></div>\n'
        "<noscript><p>The table is for a weight of 70. Your own number needs JavaScript.</p></noscript>\n"
        + picture("The same person jumping on the Earth, Venus, Mars, Mercury, the Moon and Pluto, drawn to one scale: the weaker the pull, the higher and longer the jump",
                  "The same jump on six worlds, to one scale and in real time. It leaves the ground as fast as a jump that rises 45 cm on Earth, with no air and no spacesuit in the way. "
                  "The Sun, Jupiter, Saturn, Uranus and Neptune have no ground to jump from.", "Jump again")
        + table("tool-table", ["World", "The scale would show", "Pull (m/s²)"], w_rows)
        + '<div class="callout callout--note"><p><strong>Measured.</strong> The pull is the mean value at the surface. Jupiter, Saturn, Uranus and Neptune have no ground, so theirs is the pull '
        "where their air presses as hard as ours at sea level. You could not stand on the Sun: its number is the pull at the visible surface.</p>"
        "<p><strong>Jupiter's number is a mean.</strong> Many tables print 24.79 instead: that is the pull at the equator, where the planet bulges and you stand farther from its middle. "
        "We worked it out from the same NASA sheet, its GM divided by the square of the equatorial radius.</p>"
        "<p>On a real scale the spin of a world takes a little off, more at the equator than at the poles. That is not in these numbers.</p></div>\n"
        "<h2>Why the biggest worlds do not always pull hardest</h2>\n"
        "<p>Pull depends on how much matter a world holds and on how far you stand from its middle. Saturn has the mass of about 95 Earths, but its surface is more than nine times "
        "farther from its middle, so you would weigh only about a seventh more there than at home.</p>\n"
        '<p><a href="../lab/orbit-and-escape-on-other-worlds/index.html">Try it in the Lab: how fast must you go to circle a world, or to leave it?</a></p>\n'
        + cta("See them on the map"),
        f"<p>Gravity: {sheets}</p>\n", "Your weight on other worlds", "Moon, Mars, Jupiter", "#F5C451")

    years = [r for r in rows if r["year_d"]]
    a_rows = [(r["world"], {"year": r["year_d"]}, [f'{age(SAMPLE_AGE, r["year_d"], y0):.2f}', "–", f'{r["year_d"]:.1f}']) for r in years]
    age_page = make(
        host, "age-on-other-planets", "How old are you on other planets?",
        "Give a birth date and see your age in the years of Mercury, Mars, Jupiter or Pluto, and the day of your next birthday on each planet.",
        '<p class="eyebrow">Birthdays</p>\n<h1>How old are you on other planets?</h1>\n'
        '<p class="lead">A year is one trip round the Sun. Mercury needs 88 days for it and Neptune 165 of our years, so your age depends on where you count.</p>\n'
        '<div class="tool__in"><label for="tool-birth">Your birth date</label>\n'
        '<div class="ui-field"><input class="ui-field__in" id="tool-birth" type="date" min="1900-01-01" autocomplete="off" translate="no"></div>\n'
        '<p class="dim" id="tool-bad" role="status" hidden>Choose a day from 1900 to today.</p>\n'
        '<p class="dim">The date stays in your browser. Until you choose one, the table is for a person 30 Earth years old.</p></div>\n'
        "<noscript><p>Your own age needs JavaScript.</p></noscript>\n"
        + picture("The orbits of the planets seen from the north, each with the planet's place on the birth date and its place now; the table gives the laps as numbers",
                  "Seen from the north, with the planets where they are. A ring marks each planet on the birth date, a ball marks it now, and the bright arc is the lap it has not finished. "
                  "The number beside the name counts the whole laps. The two pictures have different scales.")
        + table("tool-table", ["Planet", "Your age there, in its years", "Your next birthday there", "Its year (Earth days)"], a_rows)
        + '<div class="callout callout--note"><p><strong>Computed.</strong> Your age in days is divided by the length of the planet\'s year. The length is the mean time of one trip round the Sun, '
        "measured against the stars; real trips differ from it by a little, so a birthday far away can be off by a day or more. Earth's year here is also measured against the stars, about 20 minutes "
        "longer than the year of the calendar, so your Earth birthday can fall a day beside the one you know. Pluto is a dwarf planet.</p></div>\n"
        "<h2>Why far planets have long years</h2>\n"
        "<p>A planet farther from the Sun has a longer way to go and moves more slowly along it. Johannes Kepler found the rule in 1618: "
        "the square of the year grows as the cube of the distance.</p>\n"
        '<p><a href="../lab/keplers-third-law-race/index.html">Try it in the Lab: race the planets under Kepler\'s third law</a></p>\n'
        + cta("See them on the map"),
        f"<p>Lengths of the years: {sheets}</p>\n", "Your age on other planets", "and your next birthday", "#63E0A4")

    far = [r for r in rows if r["sun_mkm"] and r["world"] not in ("earth", "moon")]
    f_rows = [(r["world"], {}, ["–", "–", f'{r["sun_mkm"]:.0f}', f'{light_minutes(r["sun_mkm"]):.1f}']) for r in far]
    far_page = make(
        host, "how-far-are-the-planets", "How far away are the planets right now?",
        "The distance of every planet from the Earth this minute, worked out in your browser, with the minutes light needs to cross it.",
        '<p class="eyebrow">Distance</p>\n<h1>How far away are the planets right now?</h1>\n'
        '<p class="lead">The planets never stop moving, so the answer changes every minute. Here it is for this one, with the time light needs to reach us.</p>\n'
        '<p class="tool__now" id="tool-now" hidden>Nearest planet right now: <strong id="tool-near"></strong></p>\n'
        '<p class="dim" id="tool-when" hidden>Worked out for <time id="tool-time" translate="no"></time>, UTC.</p>\n'
        '<p class="dim" id="tool-failed" hidden>The distances could not be worked out in this browser. The table still shows the mean distances from the Sun.</p>\n'
        "<noscript><p>The distances from the Earth are worked out in your browser, so they need JavaScript. The mean distances from the Sun do not.</p></noscript>\n"
        + picture("Two strips from the Sun to the planets at their distances now, with a pulse of light going out and the minutes it needs to reach each",
                  "Light leaving the Sun. Each strip is to scale, and they have different scales: the upper ends just past Mars, the lower goes on to Pluto. "
                  "Planets stand at their distance from the Sun now, not in their direction, and their balls are not to scale. One second is 2 minutes of the light's time above and 40 below.", "Send the light again")
        + '<span id="tool-earth" hidden>Earth</span>\n'
        + table("tool-table", ["World", "From the Earth now (million km)", "Its light takes (minutes)", "Mean distance from the Sun (million km)",
                               "Light from the Sun takes (minutes)"], f_rows)
        + '<div class="callout callout--note"><p><strong>Modelled.</strong> The places now are computed from a model of the orbits (Astronomy Engine), not measured by us, and nothing is fetched. '
        "They are the straight-line distances between the middles of the two worlds at this moment. Light set out earlier, when the planet stood a little elsewhere; the minutes leave that out. "
        "Pluto is a dwarf planet.</p></div>\n"
        "<h2>Which planet is nearest to the Earth?</h2>\n"
        "<p>Venus comes closest of all, but it does not stay. On average over the years, Mercury is the nearest planet, because it never goes far from the Sun, while Venus and Mars spend much of their time on its far side.</p>\n"
        '<p><a href="../lab/light-speed-road-trip/index.html">Try it in the Lab: ride with the light from the Sun to Neptune</a></p>\n'
        + cta("See them on the map"),
        f"<p>Mean distances: {sheets} Places now: Astronomy Engine (MIT). Speed of light: 299 792.458 km/s, exact by definition.</p>\n",
        "How far are the planets now?", "and how long light takes", "#6EC3FF")
    return [weight_page, age_page, far_page]
