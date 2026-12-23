"""SPOT 6 and SPOT 7 (Azersky) (Astrium, now Airbus Defence and Space; launched 2012 and 2014): NORAD 38755 and 40053.

Metres, the app's axes: the Earth face (+Z) with the two telescopes' black baffles, the white X-band dish and the gold dome; the body's
2.7 m along Z; three flat panels spread from the sky end (-Z) at 120 degrees, their cells toward the sky and the Sun.

PUBLISHED: ESA's Earth Online page for SPOT 6 (facts): 712 kg, 1.55 m x 1.75 m x 2.7 m. McDowell's GCAT (CC BY 4.0): maker Astrium,
bus AstroSat-500L, 712 kg, length 2.7 m, diameter 2.0 m, span 7.0 m, shape 'Hex cyl+3 pan'.
READ OFF PICTURES, LOOKED AT ONLY (the SPOT 7 picture and the NAOMI telescope drawing on ESA's Earth Online SPOT 6 page; all rights
reserved, nothing of them is in the file; redrawn 23 Dec 2026 to follow them instead of pictures on a site whose terms forbid reuse):
a box wrapped in bright gold foil with a grey radiator window, faceted gold structure round the Earth end, the two telescopes' black
baffles side by side, a white dish on a short post, a gold dome; three flat panels with grey backs and a wire, spread from the far
end like petals; a thruster arm.
OURS (not published): which of 1.55 and 1.75 m is which, the panels' 1.8 x 1.0 m (three of them; GCAT's 7.0 m span is not followed:
the picture's petals do not reach it), their 15 degree tilt, the baffles' 0.17 m radius, the dish's, dome's and arm's sizes.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "spot67"
BX, BY, BZ = 1.55, 1.75, 2.7
BLACK = "#15171B"
WHITE = "#E9E9E6"
GREY = "#9AA0A8"
BACKP = "#A9A68E"
CELL = "#1E2747"
LINE = "#4A567A"
FRAME = "#2A2D33"


def petal(m, a):
    """One panel 1.8 m long and 1.0 m wide, hinged at the sky end's rim at angle a about Z, tilted 15 degrees toward the Earth."""
    r = V(math.cos(a), math.sin(a), 0)
    t = V(-math.sin(a), math.cos(a), 0)
    tilt = math.radians(15)
    d = unit(r * math.cos(tilt) + V(0, 0, math.sin(tilt)))   # outward along the panel
    n = unit(np.cross(t, d))                                 # the cell side
    if n[2] > 0:
        n = -n
    if np.dot(np.cross(d, t), n) < 0:
        t = -t
    root = V(r[0] * (BX / 2 + 0.05), r[1] * (BY / 2 + 0.05), -BZ / 2 + 0.15)
    pc = root + d * (0.25 + 0.9)
    R = np.column_stack([d, t, n])
    m.add("panel-edge", "body", FRAME, box(pc, (1.8, 1.0, 0.03), R, faces="xXyY"))
    m.add("panel-back", "body", BACKP, grid(pc - n * 0.015, t, d, 1.0, 1.8))
    border, cm = inlay(pc + n * 0.015, d, t, -0.9, 0.9, -0.5, 0.5, [cell_rects(-0.87, 0.87, -0.47, 0.47, 14, 8, 0.01)])
    m.add("panel-line", "body", LINE, border)
    m.add("solar-panel", "solar-panel", CELL, cm)
    m.add("yoke", "body", FRAME, merge([rod(root, pc - d * 0.9 + t * k * 0.35, 0.025, 6) for k in (-1, 1)]))
    m.add("wire", "body", WHITE, rod(pc - n * 0.03 - d * 0.6, pc - n * 0.03 + d * 0.7 + t * 0.2, 0.005, 4))


def build():
    m = Model(FILE_ID)
    blanket_box(m, "body", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXyYz", seed=6, crinkle=0.018, panels=(2, 3))
    # the grey radiator window on +X and -Y, standing 25 mm proud
    m.add("radiator", "body", GREY, merge([box((BX / 2 + 0.035, -0.2, -0.3), (0.02, 0.7, 1.1)), box((0.25, -BY / 2 - 0.035, 0.1), (0.6, 0.02, 0.9))]))
    # the Earth end: a faceted gold collar (a frustum of eight faces) round the deck, the deck dark
    z = BZ / 2
    m.add("collar", "foil", FOIL_GOLD[2], frustum((0, 0, z), (0, 0, z + 0.25), 1.12, 0.85, 8, caps=False))
    m.add("deck", "body", FRAME, disc((0, 0, z + 0.25), (0, 0, 1), 0.85, 8))
    m.add("deck-under", "body", FRAME, disc((0, 0, z + 0.001), (0, 0, -1), 0.6, 8))
    # the two telescopes' black baffles side by side, a lip at each mouth
    for x in (-0.25, 0.25):
        a = V(x, -0.2, z + 0.25)
        m.add("baffle", "body", BLACK, frustum(a, a + V(0, 0, 0.45), 0.17, 0.17, 24, caps=False))
        m.add("baffle-lip", "body", BLACK, disc(a + V(0, 0, 0.45), (0, 0, 1), 0.19, 24, r_in=0.17))
        m.add("mirror", "mirror", "#1A2230", disc(a + V(0, 0, 0.12), (0, 0, 1), 0.165, 24))
    # the gold dome (propulsion) and the white X-band dish on its post
    m.add("dome", "foil", FOIL_GOLD[0], lathe((0.35, 0.4, z + 0.25), (0, 0, 1), [(0.0, 0.22), (0.1, 0.19), (0.17, 0.12), (0.21, 0.0)], 18))
    m.add("dish-post", "body", GREY, frustum((-0.35, 0.42, z + 0.25), (-0.35, 0.42, z + 0.45), 0.04, 0.04, 10))
    m.add("dish", "body", WHITE, lathe((-0.35, 0.42, z + 0.45), (0, 0, 1), [(0.0, 0.0), (0.03, 0.08), (0.08, 0.15), (0.12, 0.19)], 20, closed=True))
    # the thruster arm on -X with its pod, and two star trackers by the deck
    m.add("arm", "body", GREY, rod((-BX / 2, 0.5, z - 0.4), (-BX / 2 - 0.5, 0.7, z + 0.2), 0.03, 8))
    m.add("pod", "body", GREY, frustum((-BX / 2 - 0.5, 0.7, z + 0.2), (-BX / 2 - 0.5, 0.7, z + 0.32), 0.06, 0.04, 10))
    tracker(m, (0.55, -0.62, z + 0.25), (0.3, -0.3, 1), up=(1, 0, 0), r=0.04)
    tracker(m, (-0.55, -0.62, z + 0.25), (-0.3, -0.3, 1), up=(1, 0, 0), r=0.04)
    # the sky end: a dark plate, the launch ring, three panels
    m.add("sky", "body", FRAME, disc((0, 0, -BZ / 2 - 0.02), (0, 0, -1), 0.55, 24))
    m.add("ring", "body", GREY, frustum((0, 0, -BZ / 2 - 0.02), (0, 0, -BZ / 2 - 0.12), 0.55, 0.52, 32, caps=False))
    for a in (90, 210, 330):
        petal(m, math.radians(a))
    return palette(m, {(None, "#1E2025"): FRAME, (None, "#2E3238"): FRAME, (None, "#9AA1AB"): GREY, (None, TAPE): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
