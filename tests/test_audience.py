#!/usr/bin/env python3
"""/families/, /curious/ and /worksheets/ (scripts/seo_audience.py): every link has a page behind it, the numbers a sheet prints are in its simulator,
and every sum a sheet asks for comes out, against numbers known apart from our files. No network, no build."""
import math
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import seo_audience as A  # noqa: E402

N = 0


def ok(cond, what):
    global N
    if not cond:
        raise SystemExit(f"FAIL: {what}")
    N += 1


def near(a, b, e, what):
    ok(abs(a - b) <= e, f"{what}: {a} is not {b} within {e}")


pages = A.pages("https://www.spaceradar.ai")
ok([p.path for p in pages] == ["families/index.html", "curious/index.html", "worksheets/index.html"], "the three pages")
seo = (ROOT / "scripts/seo_pages.py").read_text(encoding="utf-8")
tours = (ROOT / "registry/tours.yaml").read_text(encoding="utf-8")
for p in pages:
    ok(len(p.title) <= 60 and 70 <= len(p.description) <= 160, f"{p.path}: title and description fit")
    ok(p.body.count("<h1") == 1 and p.body.count("btn--map") == 1, f"{p.path}: one h1, one ember action")
    ok(not re.search(r"\$\d|\bPro\b|\bUltra\b|licen[cs]e|gift|answer key|NGSS|GCSE|KS\d", p.body), f"{p.path}: no price, plan, code or thing not built")
    for href in re.findall(r'href="\.\./([^"]*)"', p.body):
        if href.startswith("#trip="):
            ok(re.search(rf"\bid: {re.escape(href[6:])}\s", tours), f"{p.path}: the trip {href[6:]}")
        elif href.startswith("lab/"):
            ok((ROOT / "site" / (href if href.endswith(".html") else href + "index.html")).exists(), f"{p.path}: {href}")
        elif href:
            made = href.split("/")[0]
            ok(f"{made}/index.html" in seo or (ROOT / f"scripts/seo_{made}.py").exists(), f"{p.path}: {href}")

# every number given is in the simulator it is taken from
src = {s[0]: (ROOT / f"site/lab/{s[0]}/index.html").read_text(encoding="utf-8") for s in A.SHEETS}
for slug, needs in {"earths-in-jupiter": ["RR=10.973", "RAT=1321.33"], "inverse-square-flashlight": ["L=382.8e24", "D0=149.6e9", "4515/149.6"],
                    "radio-ping-pong-with-mars": ["min:54.6", "max:401.4", "C=299792.458"], "keplers-third-law-race": ["1.52371034,687.0", "5.202887,4331", "30.06992276,59800"],
                    "solar-system-in-your-street": ["['Earth',12756,149.6]", "['Mars',6792,228]", "['Jupiter',142984,778.5]", "['Neptune',49528,4515]", "['The Sun',1391400,0]", "Math.log10(105)"]}.items():
    for n in needs:
        ok(n in src[slug], f"{slug}: {n}")
ok(len(A.SHEETS) == len(src) == 5 and all(len(s[4]) == 5 for s in A.SHEETS), "five sheets of five questions")
ok(all(A.lines(q) in (A.LINES_SHORT, A.LINES_WORK) for s in A.SHEETS for q in s[4]) and A.lines(A.SHEETS[0][4][1]) == A.LINES_WORK and A.lines(A.SHEETS[0][4][0]) == A.LINES_SHORT, "answer room by question")
ok(pages[2].body.count('lang="en" dir="ltr" translate="no"') == 5, "the sheets are marked as English")

# the sums. Jupiter's volume is 1321.3 Earths (NASA fact sheet ratio)
near(10.973 ** 3, 1321.33, 0.5, "Jupiter in Earths")
near(2 ** 3, 8, 0, "twice the radius")
# the solar constant is 1361 W/m2 (Kopp and Lean 2011: 1360.8); at Neptune about 1.5
near(3.828e26 / (4 * math.pi * 149.6e9 ** 2), 1361, 1, "sunlight at the Earth")
near(1361 / 4, 340, 1, "at twice")
near(1361 / 30.18 ** 2, 1.49, 0.01, "at Neptune")
near(4515 / 149.6, 30.18, 0.005, "Neptune's distance")
near(54.6e6 / 299792 / 60, 3.04, 0.01, "Mars near")
near(401.4e6 / 299792 / 60, 22.3, 0.05, "Mars far")
near(2 * 401.4e6 / 299792 / 60, 44.6, 0.1, "there and back")
near(299792 * 600 / 1e6, 179.9, 0.1, "ten minutes")
ok(2 * 10 > 5, "the driver is too late")
# Kepler: Jupiter 11.86 years, Neptune 164.8 (JPL)
near(4331 / 365.2, 11.86, 0.01, "Jupiter's year")
near(59800 / 365.2, 164.8, 1.2, "Neptune's year, as the simulator has it")
near(1.88 ** 2, 1.52 ** 3, 0.03, "Mars")
near(11.86 ** 2, 5.20 ** 3, 0.1, "Jupiter")
near(4 ** 1.5, 8, 1e-9, "a planet at 4 au")
near(27 ** (2 / 3), 9, 1e-9, "a year of 27")
k = 105 / 4515
near(4515 / 105, 43, 0.001, "million km in a metre")
near(149.6 * k, 3.48, 0.01, "the Earth on the pitch")
near(228 * k, 5.30, 0.01, "Mars on the pitch")
near(778.5 * k, 18.1, 0.05, "Jupiter on the pitch")
near(1.3914 * k * 100, 3.2, 0.05, "the Sun, in centimetres")
print(f"audience: {N} checks ok")
