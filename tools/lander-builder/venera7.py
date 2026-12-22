"""lander-builder: the Venera 7 landing capsule, as it stood on Venus (batch layers-4, 2026-12-21); Venera 8's was of its design.

One file, `venera-7`, a tree of one NAMED PART, on the part-aware builder of release 1.5.0 (tools/vostok-builder/vlib.py). Metres, +Y
up, the origin on the ground under the middle of the capsule.

WHAT IS PUBLISHED AND WHAT IS OURS.
  * The capsule was the 3MV family's near-sphere, hardened (Wikipedia, 'Venera 7', read 2026-12-21: 'designed to be able to survive
    pressure of up to 18 megapascals'); the family's capsule was 'a nearly spherical landing capsule 1 metre in diameter' (Wikipedia,
    'Venera 4', read the same day), and that is the size drawn. Venera 8's capsule kept the design with thinner walls and reworked
    antennas (Russian Wikipedia, 'Венера-8': the wall cut 'from 25 to 12 mm', the 'antenna-feeder system' reworked), so its file is
    this one and its card says what differs. Venera 7 'probably bounced onto its side' (Wikipedia); it is drawn upright, and its
    card says so.
  * OURS, read off the photographs of the model in the Cosmos Pavilion, Moscow ('Venera-7', Commons) and the 1:2 model in Zhytomyr
    ('Venera-7 spuskaemiy apparat', Commons) against the cited 1 m: the cut of the top (0.8 m across), the recessed deck, the
    striped dome of the helical antenna (0.26 m), the ladder antenna on the side, the handles and the parachute straps. To about
    fifteen per cent. NO LETTERING is drawn (the Zhytomyr model carries some).

    python3 tools/lander-builder/venera7.py <out.json>   (tools/lander-builder/build.sh writes the .glb)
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
from luna9 import sweep, at, out, tang, _frame  # noqa: E402

COAT = "#4A3630"         # the heat-protective coat's dark brown
COAT_D = "#3A2A25"
RIM = "#9A4434"          # the red rim round the top
DECK = "#9DB6C6"         # the pale blue top deck
DECK_D = "#7891A2"
BLACK = "#1C1C1E"
WHITE = "#E6E4DE"
STEEL = "#C3C7CC"
STRAP = "#D8CCAE"        # the parachute straps

SEG = 56
RB = 0.50                # 1 m (cited, the 3MV capsule)
YC = 0.50
Y_CUT = 0.80             # where the top is cut: 0.8 m across (OURS)


def body(st):
    lat_cut = math.degrees(math.asin((Y_CUT - YC) / RB))
    prof = [(YC - RB * math.sin(math.radians(a)), RB * math.cos(math.radians(a))) for a in range(90, -1, -6)]
    prof += [(YC + RB * math.sin(math.radians(a)), RB * math.cos(math.radians(a))) for a in np.linspace(6, lat_cut, 7)]
    # two bands of the coat, a shade apart, split at the middle (the models show a seam there)
    lo = [p for p in prof if p[0] <= YC + 1e-6]
    hi = [p for p in prof if p[0] >= YC - 1e-6]
    st.add("coat-low", "body", COAT_D, lib.lathe((0, 0, 0), (0, 1, 0), lo, SEG))
    st.add("coat-up", "body", COAT, lib.lathe((0, 0, 0), (0, 1, 0), hi, SEG))
    st.add("seam", "body", COAT_D, torus((0, YC + 0.02, 0), (0, 1, 0), RB + 0.001, 0.005, SEG, 4))
    r_cut = math.sqrt(RB ** 2 - (Y_CUT - YC) ** 2)
    # the red rim and the recessed blue deck with its bolt ring
    st.add("rim", "body", RIM, lib.lathe((0, 0, 0), (0, 1, 0), [(Y_CUT, r_cut), (Y_CUT + 0.012, r_cut - 0.004), (Y_CUT + 0.012, r_cut - 0.045)], SEG))
    st.add("deck-wall", "body", DECK_D, lib.lathe((0, 0, 0), (0, 1, 0), [(Y_CUT + 0.012, r_cut - 0.045), (Y_CUT - 0.02, r_cut - 0.05)], SEG))
    st.add("deck", "body", DECK, lib.disc((0, Y_CUT - 0.02, 0), (0, 1, 0), r_cut - 0.05, SEG))
    bolts = [frustum(at(a, r_cut - 0.07, Y_CUT - 0.02), at(a, r_cut - 0.07, Y_CUT - 0.008), 0.009, 0.009, 6, caps=True) for a in range(0, 360, 20)]
    st.add("bolts", "body", STEEL, merge(bolts))
    # the bottom: a darker crushed patch where it hit
    st.add("foot", "body", BLACK, lib.disc((0, 0.004, 0), (0, -1, 0), 0.06, 16))


def dome(st):
    """The helical antenna under its dome: the stripes of the spiral as bands of the dome's own faces, a steel ring round its foot."""
    c = V(0, Y_CUT - 0.02, 0)
    r = 0.13
    bands = np.linspace(0, 90, 13)
    for k in range(12):
        a0, a1 = bands[k], bands[k + 1]
        prof = [(c[1] + r * math.sin(math.radians(a)), r * math.cos(math.radians(a))) for a in np.linspace(a0, a1, 3)]
        if a1 >= 90:
            prof[-1] = (c[1] + r, 0.0)
        st.add("dome", "body", BLACK if k % 2 else WHITE, lib.lathe((0, 0, 0), (0, 1, 0), prof, 32))
    st.add("dome-ring", "body", STEEL, frustum(c, c + V(0, 0.03, 0), r + 0.018, r + 0.012, 32, caps=False))
    st.add("dome-ring-top", "body", STEEL, lib.disc(tuple(c + V(0, 0.03, 0)), (0, 1, 0), r + 0.012, 32, r_in=r * 0.98))


def fittings(st):
    r_cut = math.sqrt(RB ** 2 - (Y_CUT - YC) ** 2)
    y = Y_CUT - 0.02
    # the bent handles and the parachute container's arms over the deck
    st.add("handle", "body", STEEL, sweep([at(200, r_cut - 0.06, y), at(205, r_cut - 0.10, y + 0.09), at(250, 0.22, y + 0.12), at(300, 0.20, y + 0.11),
                                         at(330, r_cut - 0.09, y + 0.08), at(335, r_cut - 0.05, y)], 0.012, 6))
    st.add("handle", "body", STEEL, sweep([at(60, r_cut - 0.06, y), at(70, 0.25, y + 0.10), at(120, 0.24, y + 0.10), at(130, r_cut - 0.06, y)], 0.011, 6))
    # the hatches and fittings on the deck
    for a, sz in ((150, (0.14, 0.04, 0.10)), (20, (0.10, 0.05, 0.08)), (270, (0.12, 0.03, 0.12))):
        st.add("deck-box", "body", DECK_D, box(tuple(at(a, 0.24, y + sz[1] / 2 - 0.01)), sz, _frame(a)))  # sunk 1 cm: no face on the deck's plane
    st.add("pin", "body", STEEL, merge([frustum(at(a, 0.26, y), at(a, 0.26, y + 0.07), 0.012, 0.012, 8, caps=True) for a in (95, 175, 235)]))
    # the ladder antenna on the side: a bar standing up from the rim with three cross-bars and a loop
    a = 205
    base = at(a, r_cut + 0.02, Y_CUT - 0.10)
    top = base + V(0, 0.22, 0) + out(a) * 0.02
    t = tang(a)
    st.add("ladder", "body", STEEL, merge([rod(base, top, 0.009, 6)] + [rod(base + (top - base) * f - t * 0.11, base + (top - base) * f + t * 0.11, 0.006, 5)
                                                                          for f in (0.15, 0.4, 0.65)]))
    loop = [top + t * 0.12 * math.cos(math.radians(q)) + V(0, 0.05 + 0.05 * math.sin(math.radians(q)), 0) for q in range(0, 361, 30)]
    st.add("ladder", "body", STEEL, sweep(loop, 0.006, 4))
    st.add("ladder-mount", "body", STEEL, box(tuple(base), (0.06, 0.05, 0.04), _frame(a)))
    # the parachute straps: knotted ends on the deck and one strap over the side
    for a in (110, 300, 20):
        p = at(a, 0.28, y)
        st.add("strap-knot", "body", STRAP, lib.sphere(p + V(0, 0.04, 0), 0.05, 5, 10, squash=0.7))
    pts = [at(300, 0.30, y + 0.06), at(305, r_cut + 0.02, Y_CUT + 0.03)] + [at(308, RB * math.cos(math.radians(la)) + 0.024, YC + RB * math.sin(math.radians(la))) for la in (30, 0, -30, -55)] + [at(312, 0.62, 0.01), at(320, 0.85, 0.01)]
    st.add("strap", "body", STRAP, sweep(pts, 0.014, 5))


def build():
    st = Stage("venera-7")
    body(st)
    dome(st)
    fittings(st)
    veh = Vehicle("venera-7")
    veh.add("venera-7", st, (0.0, 0.5, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] in ("-h", "--help"):
        print("usage: python3 tools/lander-builder/venera7.py <out.json>   (tools/lander-builder/build.sh writes the .glb)")
        sys.exit(0 if len(sys.argv) == 2 else 2)
    os.makedirs(os.path.dirname(sys.argv[1]) or ".", exist_ok=True)
    build().export(sys.argv[1], limit=14)
