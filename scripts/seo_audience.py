#!/usr/bin/env python3
"""The pages for a reader (internal #667, #666): /families/, /curious/ and /worksheets/. Built by scripts/seo_pages.py.

/families/, /curious/ and the page around the sheets are in every language. The sheets are English (translate=no), and the page says so.
Every number on a sheet is one its own Lab simulator shows, and every answer can be worked out from the sheet; tests/test_audience.py works
them out. The sheets hold no answers and no curriculum code. Nothing runs here: printing is the browser's own.
"""
from __future__ import annotations

from seo_common import ROOT, Page, esc, webpage
from seo_share import Spec

FREE = "Free, with no account and no advertising."
PIC = '<p class="dim">The pictures are scenes from trips on the map.</p>\n'

FAMILIES = [
    ("../iss/index.html", "Wave at the space station", "It is bright enough to see with no telescope, and people live on it. The page tells you when it next crosses your sky."),
    ("../#trip=moon-phases", "Find out why the Moon changes shape", "Fly beside the Moon for a month, then look up from your own street."),
    ("../print/index.html", "Make a paper planet", "Print a globe, cut it out and glue it. Younger hands will need help with the scissors."),
    ("../lab/solar-system-in-your-street/index.html", "Lay the planets out on your street", "Say how much room you have, and the simulator gives the size of each world and where to put it."),
    ("../lab/venus-day-race/index.html", "Race a day against a year", "On one planet a single turn takes longer than a trip round the Sun. Guess which, then watch."),
]
CURIOUS = [
    ("../lab/light-time-to-the-spacecraft/index.html", "How long does a hello take?", "Light is quick, and the spacecraft are far. See how long a message needs to reach each one."),
    ("../#trip=out-to-the-edge", "How far does it go?", "Fly outward from home, past the last planet and the nearest stars, to the farthest light we can see."),
    ("../lab/find-a-planet-by-its-wobble/index.html", "How do you find a planet nobody can see?", "A planet makes its star sway. Fold real measurements of the star at the right period, and the planet shows."),
    ("../#trip=satellites-and-junk", "What is flying over us?", "Working satellites, dead ones and pieces of both. Each is drawn where its orbit puts it now."),
    ("../accuracy/index.html", "How do you know?", "Which of our numbers are measured, which are worked out and which are only drawn, and how to tell us when one is wrong."),
]


# A scene from one of the map's trips for each card, in the cards' order (site/images/trips, 640 x 360); the link's words say what it opens.
PICTURES = {"families": ["journey-to-the-station", "moon-phases", "birth-of-the-solar-system", "a-year-in-a-minute", "the-sun-today"],
            "curious": ["outer-solar-system", "to-the-edge", "travel-to-exoplanets", "satellites-and-junk", "through-a-telescope"]}


def cards(rows, pics) -> str:
    return '<ul class="cards cards--pic">' + "".join(
        f'<li><img src="../images/trips/{p}.webp" alt="" width="640" height="360" loading="{"eager" if i < 2 else "lazy"}" decoding="async">'
        f'<h3><a href="{esc(h)}">{esc(t)}</a></h3><p>{esc(x)}</p></li>' for i, ((h, t, x), p) in enumerate(zip(rows, pics))) + "</ul>\n"


# The sheets' drawings, from the sheet's own numbers: lines and words in the page's colour, so they print.
def svg(h: int, label: str, inner: str) -> str:
    return f'<svg class="sheet__fig" viewBox="0 0 640 {h}" role="img" aria-label="{esc(label)}">{inner}</svg>\n'


def txt(x, y, s, anchor="middle") -> str:
    return f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}">{esc(s)}</text>'


def drawing(slug: str) -> str:
    if slug == "earths-in-jupiter":
        R = 86
        return svg(190, "Jupiter and the Earth, drawn to the same scale", f'<circle cx="250" cy="95" r="{R}"/><circle class="on" cx="430" cy="95" r="{R / 10.973:.2f}"/>'
                   + txt(250, 100, "Jupiter") + txt(430, 125, "Earth"))
    if slug == "inverse-square-flashlight":
        out = '<circle class="on" cx="30" cy="95" r="10"/>'
        for n, x in ((1, 150), (2, 270), (3, 390)):
            s = 24 * n
            out += f'<rect x="{x}" y="{95 - s / 2}" width="{s}" height="{s}"/>' + "".join(
                f'<path d="M{x + 24 * k} {95 - s / 2}v{s}M{x} {95 - s / 2 + 24 * k}h{s}"/>' for k in range(1, n)) + txt(x + s / 2, 165, f"×{n}")
        return svg(180, "The same light spread over one, four and nine squares", out)
    if slug == "radio-ping-pong-with-mars":
        k = 500 / 401.4
        return svg(120, "The smallest and the largest distance to Mars, to one scale", "".join(
            f'<path d="M60 {y}h{d * k:.1f}"/><circle class="on" cx="60" cy="{y}" r="6"/><circle cx="{60 + d * k:.1f}" cy="{y}" r="4"/>' + txt(60 + d * k + 10, y - 10, f"Mars, {d} million km", "start" if d < 100 else "end")
            for y, d in ((40, 54.6), (95, 401.4))) + txt(50, 45, "Earth", "end") + txt(50, 100, "Earth", "end"))
    if slug == "keplers-third-law-race":
        # two scales on one line, said on the drawing: 0 to 2 au over 200 px, then 2 to 31 au over 330 px
        X = lambda a: 40 + a * 100 if a <= 2 else 270 + (a - 2) * 330 / 29
        dots = "".join(f'<circle cx="{X(a):.1f}" cy="48" r="4"/>' + txt(X(a), 80, w) for a, w in ((1.0, "Earth"), (1.52, "Mars"), (5.2, "Jupiter"), (30.07, "Neptune")))
        return svg(120, "Distances from the Sun: the first part, to 2 au, drawn larger than the rest", '<path d="M40 48h200M300 48h300M240 40l12 16M288 40l12 16"/><circle class="on" cx="40" cy="48" r="9"/>'
                   + txt(40, 80, "Sun") + dots + txt(140, 22, "0 to 2 au, drawn larger") + txt(450, 22, "2 to 31 au"))
    k = 560 / 105
    return svg(90, "An empty pitch, from the Sun to Neptune, to mark", f'<path d="M40 40h560M40 30v20M600 30v20"/>' + "".join(f'<path d="M{40 + m * k:.1f} 35v10"/>' for m in range(5, 105, 5))
               + txt(40, 75, "Sun, 0 m", "start") + txt(600, 75, "Neptune, 105 m", "end"))


def make(host, path, title, desc, eyebrow, h1, lead, button, rest, name, number, colour) -> Page:
    body = (f'<p class="eyebrow">{eyebrow}</p>\n<h1>{h1}</h1>\n<p class="lead">{lead}</p>\n'
            f'<div class="cta"><a class="btn btn--map" href="../">{button}</a><p>{FREE}</p></div>\n{rest}')
    page = Page(path=f"{path}/index.html", title=title, description=desc, body=body, og_title=title,
                extra_script='<link rel="stylesheet" href="../css/audience.css">\n')
    page.jsonld = [webpage(host, page, [(title, "")])]
    page.share = Spec(key=f"{path}/index", name=name, number=number, caption="Space Radar", kind="plain", colour=colour, alt=f"Rings and a dot, captioned {name}.")
    return page


# The sheets: slug of the simulator, the question, what to do, the numbers given (a table: heads, rows), the questions.
SHEETS = [
    ("earths-in-jupiter", "How many Earths would fill Jupiter?",
     "Guess first and write your guess down. Then run the simulator and read the line under the picture.",
     (["", "Number"], [["Jupiter's radius, in Earth radii", "10.973"]]),
     ["My guess, before I looked:", "A volume grows with the cube of the radius. Work out 10.973 × 10.973 × 10.973.",
      "Compare your answer with the number in the simulator. How far apart are they?",
      "If a planet had twice the Earth's radius, how many Earths would its volume hold?",
      "The simulator says real balls would not fit that many. Why not?"]),
    ("inverse-square-flashlight", "Why is it dim far from the Sun?",
     "Run the simulator and stop it when the distance reads ×1, ×2 and ×3. Write what the light reads each time.",
     (["", "Number"], [["Sunlight at the Earth", "1361 W/m²"], ["Neptune's distance, in Earth distances", "30.18"]]),
     ["The light at ×1, ×2 and ×3 is:", "Finish the rule: at n times the distance, the light is 1 / ____ .",
      "Work out the sunlight at twice the Earth's distance, in W/m².", "Work out the sunlight at Neptune, in W/m², and compare it with the simulator.",
      "A torch lights a patch on a wall. You step back to three times the distance. How many times bigger is the patch?"]),
    ("radio-ping-pong-with-mars", "How long does a message to Mars take?",
     "Move the distance to its smallest and then to its largest. Write down both one-way times.",
     (["", "Number"], [["Speed of light", "299,792 km/s"], ["Smallest distance in the simulator", "54.6 million km"], ["Largest distance in the simulator", "401.4 million km"]]),
     ["One way, smallest and largest, from the simulator:", "Check both: distance divided by the speed of light, then divided by 60 for minutes.",
      "How long is it from sending a question to hearing the answer, at the largest distance?",
      "A rover is 10 minutes of light away and sees a cliff 5 minutes ahead. Can a driver on the Earth stop it? Say why.",
      "At what distance does a message take exactly 10 minutes one way?"]),
    ("keplers-third-law-race", "Why are far planets' years so long?",
     "Read the table in the simulator. The distance is in au: the Earth's distance from the Sun is 1.",
     (["Planet", "Distance (au)", "Year (Earth years)"], [["Earth", "1.00", "1.00"], ["Mars", "1.52", "1.88"], ["Jupiter", "5.20", ""], ["Neptune", "30.07", ""]]),
     ["Fill in the two empty years from the simulator.", "For Mars, work out the year × the year, and the distance × the distance × the distance.",
      "What do you notice about the two answers? Try it for Jupiter too.", "A planet is at 4 au. Use the rule to find its year.",
      "Another planet has a year of 27 Earth years. How far from its Sun-like star is it?"]),
    ("solar-system-in-your-street", "Where would Neptune be on your street?",
     "Set the length from the Sun to Neptune to 105 metres, about a football pitch, and check your answers at the end.",
     (["World", "Distance from the Sun (million km)"], [["Earth", "149.6"], ["Mars", "228"], ["Jupiter", "778.5"], ["Neptune", "4515"]]),
     ["Neptune is at 105 m. How many million kilometres is one metre?", "Work out where the Earth, Mars and Jupiter go, in metres.",
      "The Sun is 1,391,400 km wide. How wide is it on your pitch, in centimetres?",
      "Which two neighbours in this table have the biggest gap between them?", "Read the note under the simulator. What is not true to life about planets in a row?"]),
]


# Answer room on paper: ruled lines 7.5 mm apart, LINES_WORK for a question that asks for working, LINES_SHORT for the rest. The counts are
# chosen so the longest sheet fits US Letter with a margin (the runner measures each sheet in print against the page).
LINES_SHORT, LINES_WORK = 3, 4
WORK = ("work out", "check both", "use the rule", "how far", "how long", "how wide", "how many")


def lines(question: str) -> int:
    return LINES_WORK if any(w in question.lower() for w in WORK) else LINES_SHORT


def sheet(n: int, slug: str, q: str, do: str, given, asks) -> str:
    if not (ROOT / "site" / "lab" / slug / "index.html").exists():
        raise SystemExit(f"seo_audience: no simulator {slug}")
    heads, rows = given
    th = "".join(f'<th scope="col">{esc(h)}</th>' for h in heads)
    tr = "".join(f'<tr><th scope="row">{esc(r[0])}</th>' + "".join(f"<td>{esc(c)}</td>" for c in r[1:]) + "</tr>" for r in rows)
    ol = "".join(f'<li><p>{esc(a)}</p><div class="sheet__lines" aria-hidden="true">{"<i></i>" * lines(a)}</div></li>' for a in asks)
    return (f'<section class="sheet" id="{slug}" lang="en" dir="ltr" translate="no">\n<p class="sheet__name"><span>Name:</span> <span class="sheet__blank"></span> <span>Date:</span> <span class="sheet__blank"></span></p>\n'
            f'<h2>{n}. {esc(q)}</h2>\n<p>{esc(do)}</p>\n{drawing(slug)}<p class="sheet__go">Simulator: <a href="../lab/{slug}/index.html">spaceradar.ai/lab/{slug}/</a></p>\n'
            f'<table><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table>\n<ol>{ol}</ol>\n</section>\n')


def pages(host: str) -> list[Page]:
    fam = make(host, "families", "Space for families: five things to do",
               "Five things to do together: see the space station, follow the Moon, make a paper planet and lay the planets out on your street.",
               "For families", "Five things to do with space, together",
               "Some need a dark sky, some need scissors, and some need only a question. None needs a telescope.",
               "Open the map together", cards(FAMILIES, PICTURES["families"])
               + "<h2>Before you start</h2>\n<p>Never look at the Sun with bare eyes, binoculars or a telescope. Nothing on this page asks you to.</p>\n" + PIC,
               "Space for families", "five things to do", "#ffd166")
    cur = make(host, "curious", "Space for the curious: five questions",
               "Five questions about space, each answered by something you can move: a flight, a simulator, the sky above you now, and where our numbers come from.",
               "For the curious", "Five questions, and something to move for each",
               "Reading an answer is quick. Moving it is better: change one thing, and see what else has to change.",
               "Open the map", cards(CURIOUS, PICTURES["curious"])
               + '<h2>Still asking?</h2>\n<p><a href="../lab/index.html">Every simulator in the Lab shows one idea, on one page.</a></p>\n' + PIC,
               "Space for the curious", "five questions", "#9ad1ff")
    work = make(host, "worksheets", "Printable space worksheets, one page each",
                "Five printable worksheets, one page each for A4 or Letter, made from the simulators of the Space Radar Lab and their own numbers.",
                "Print and work", "Space worksheets to print",
                "Five sheets, a page each. Each one starts from a simulator, gives its numbers, and asks for the rest.",
                "Open the map", '<p class="noprint">Print this page for all five, or choose one page in the print window. The sheets are in English and hold no answers: each can be worked out from the sheet or read in the simulator.</p>\n'
                + "".join(sheet(i, *s) for i, s in enumerate(SHEETS, 1)), "Space worksheets", "five sheets", "#63e0a4")
    work.extra_script += '<link rel="stylesheet" href="../css/worksheets.css">\n'
    work.foot = "<p>Every number is the one its simulator shows; each simulator names its source.</p>\n"
    return [fam, cur, work]
