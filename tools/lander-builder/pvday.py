"""lander-builder: the Pioneer Venus Day Probe, one of the Multiprobe's three small probes, drawn nose-down as it fell (batch layers-9,
2026-12-22).

The Day Probe was not built to land, and it outlived its landing: 'The Day Probe survived the impact, returning data from the
surface for 67 minutes and 37 seconds after reaching the surface' (Wikipedia, 'Pioneer Venus Multiprobe', read 2026-12-22). How it
came to rest is not published, so it is drawn as it fell, its heat shield's nose on the ground and its axis upright, and the card
says so.

PUBLISHED (Wikipedia, 'Pioneer Venus Multiprobe', read 2026-12-22): 'Three identical small probes, around 0.8 meters (2 ft 7 in) in
diameter'; 'These probes consisted of spherical pressure vessels surrounded by an aeroshell'; 'they had no parachutes and the
aeroshells did not separate from the probes'; 90 kg each (the infobox); and the parts the article's diagram of a small probe names:
the antenna, the temperature sensor, the frontal protection (the heat shield), the hermetic container (the sphere, inside the
aeroshell and not seen, so not drawn), the nephelometer and the radiometer. The large probe's heat shield was 'blunt cone-shaped' with 'an ablative carbon phenolic coating' (NASA NSSDCA,
'Pioneer Venus Probe' 1978-078D, read the same day); the small probes' shields are drawn of the same kind.

OURS, read off NASA Ames's photograph of the Multiprobe at Hughes in December 1976 ('Pioneer Venus 2 inspection', Commons, public
domain), where the three small probes stand on the bus beside the large one, against the cited 0.8 m, to about fifteen per cent: the cone's half-angle (45 degrees) and its rounded nose, the aft cover (a cone 0.26 m high in 32 silver gores with dark
strips between them, as NASA Ames's photograph of the Multiprobe shows the small probes on the bus), the antenna (a short drum at
its top), the temperature sensor's boom, the two windows (the nephelometer's and the radiometer's) and where each is. The heat
shield's side, against the bus in the photograph, is not seen there: its shape is the large probe's kind. NO LETTERING is drawn.

    python3 tools/lander-builder/pvday.py <out.json>   (tools/lander-builder/build.sh pioneer-venus-small)
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "vostok-builder"))
from vlib import *  # noqa: F401,F403,E402
import lib  # noqa: E402

SHIELD = "#3B2F2A"      # the carbon phenolic shield, charred dark brown
SHIELD_D = "#2C2320"
SHELL = "#C8CCD1"       # the aeroshell's back and the aft cover, light grey
TITAN = "#9EA3A9"       # the titanium sphere
DARK = "#24272C"
WINDOW = "#4C6E86"      # the windows' sapphire, a blue-grey
WHITE = "#E3E5E7"

R_BASE = 0.38           # 0.76 m across the aeroshell's base (published 'around 0.8 m')
HALF = math.radians(45.0)
R_NOSE = 0.10
AFT_H = 0.26        # the aft cover's height over the rim (ours)


def build():
    st = Stage("pioneer-venus-small")
    # the cone, nose down: the nose's tip at y = 0, the base 0.38 m out, up the cone at 45 degrees
    y_tan = R_NOSE * (1 - math.sin(HALF))      # where the nose's sphere meets the cone
    r_tan = R_NOSE * math.cos(HALF)
    y_base = y_tan + (R_BASE - r_tan) / math.tan(HALF)
    prof = [(0.0, 0.0)]
    for k in range(1, 7):
        th = (math.pi / 2 - HALF) * k / 6
        prof.append((R_NOSE * (1 - math.cos(th)), R_NOSE * math.sin(th)))
    prof.append((y_base, R_BASE))
    st.add("shield", "body", SHIELD, lib.lathe(V(0, 0, 0), (0, 1, 0), prof, 40))
    # the shield's rim
    st.add("rim", "body", SHIELD_D, frustum(V(0, y_base, 0), V(0, y_base + 0.03, 0), R_BASE, R_BASE, 40, caps=False))
    # the aft cover: a cone from the rim to a small cap over the pressure vessel, in 32 gores, silver with a narrow dark strip
    # between each two (the photographs' striped covers); the strips are gores of the cone itself, not a layer on it
    y0, y1, r1 = y_base + 0.03, y_base + 0.03 + AFT_H, 0.07
    silver, dark = [], []
    n = 32
    for k in range(n):
        for (f0, f1, out) in ((0.0, 0.8, silver), (0.8, 1.0, dark)):
            a0 = 2 * math.pi * (k + f0) / n
            a1 = 2 * math.pi * (k + f1) / n
            P = np.array([[R_BASE * math.cos(a0), y0, R_BASE * math.sin(a0)], [R_BASE * math.cos(a1), y0, R_BASE * math.sin(a1)],
                          [r1 * math.cos(a1), y1, r1 * math.sin(a1)], [r1 * math.cos(a0), y1, r1 * math.sin(a0)]])
            out.append((P, np.array([[0, 2, 1], [0, 3, 2]], np.int64)))
    st.add("aft-cover", "body", SHELL, merge(silver))
    st.add("aft-strips", "body", DARK, merge(dark))
    st.add("aft-cap", "body", TITAN, frustum(V(0, y1, 0), V(0, y1 + 0.03, 0), r1, 0.05, 24, caps=True))
    # the antenna on top: a short drum and its cap
    top = y1 + 0.03
    st.add("antenna", "body", WHITE, frustum(V(0, top - 0.005, 0), V(0, top + 0.05, 0), 0.03, 0.026, 16, caps=True))
    # the two windows (the nephelometer's and the radiometer's), short drums standing 1 cm out of the cover
    wins = []
    slope = math.atan2(R_BASE - r1, AFT_H)
    for az, f in ((30.0, 0.45), (170.0, 0.55)):
        a = math.radians(az)
        rr = R_BASE + (r1 - R_BASE) * f
        c = V(rr * math.cos(a), y0 + AFT_H * f, rr * math.sin(a))
        nrm = V(math.cos(slope) * math.cos(a), math.sin(slope), math.cos(slope) * math.sin(a))
        wins.append(frustum(c - nrm * 0.01, c + nrm * 0.012, 0.03, 0.03, 14, caps=True))
    st.add("windows", "body", WINDOW, merge(wins))
    # the temperature sensor: a thin boom out from the back's edge, with its small head
    a = math.radians(260.0)
    p0 = V(0.30 * math.cos(a), y_base + 0.03 + AFT_H * 0.2, 0.30 * math.sin(a))
    p1 = V(0.44 * math.cos(a), y_base + 0.16, 0.44 * math.sin(a))
    st.add("temp-boom", "body", WHITE, rod(p0, p1, 0.008, 6))
    st.add("temp-head", "body", DARK, frustum(p1, p1 + V(0, 0.03, 0), 0.014, 0.014, 8, caps=True))
    veh = Vehicle("pioneer-venus-small")
    veh.add("pioneer-venus-small", st, (0.0, 0.3, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] in ("-h", "--help"):
        print("usage: python3 tools/lander-builder/pvday.py <out.json>")
        sys.exit(0 if len(sys.argv) == 2 else 2)
    os.makedirs(os.path.dirname(sys.argv[1]) or ".", exist_ok=True)
    build().export(sys.argv[1], limit=14)
