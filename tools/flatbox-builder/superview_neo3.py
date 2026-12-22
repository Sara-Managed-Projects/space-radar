"""SuperView Neo-3 (Siwei Gaojing 3), China Siwei's optical satellites built by CAST (SUPERVIEW NEO-3 01 and 02): forge #174.

Metres, the app's axes for a satellite: the telescope's aperture on the Earth face (+Z), the one wing out of +X on a truss, cells +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): optical Earth observation, 540 kg, CAST3000B bus (marked uncertain there), solar
arrays and batteries; 01 launched 15 April 2024, 02 on 15 March 2025 (a constellation of eight is planned).
READ OFF A PICTURE, LOOKED AT ONLY (CAST's rendition as Gunter's Space Page prints it; not free, in no file): a gold-foil box with
the telescope's round black hood and gold secondary set into one face, a white radiator strip down an edge, a gold-foiled barrel
behind; ONE wing of three long panels standing off the box on a two-legged truss.
OURS (not published): every size: the 1.0 x 1.0 x 1.0 m box, the hood's 0.3 m radius, the 1.0 x 0.9 m panels, the truss.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "superview-neo3"
B = 1.0
DARK = "#2A2D33"
WHITE = "#E4E6E3"
CELL = "#1E2B6E"


def build():
    m = Model("superview-neo3")
    flib.blanket_box(m, "body-foil", (0, 0, 0), (B, B, B), FOIL_GOLD, seed=23, panels=(2, 2))
    # the telescope: a dark hood set into the Earth face, the gold secondary on three vanes, the foil barrel behind (-Z)
    h0 = V(-0.05, 0.05, B / 2)
    m.add("hood", "body", DARK, frustum(h0 - V(0, 0, 0.02), h0 + V(0, 0, 0.14), 0.31, 0.34, 28, caps=False))
    m.add("hood-ring", "body", DARK, torus(h0 + V(0, 0, 0.14), (0, 0, 1), 0.34, 0.015, 28, 4))
    m.add("hood-floor", "mirror", "#1A2230", disc(h0 + V(0, 0, 0.02), (0, 0, 1), 0.3, 28))
    m.add("secondary", "foil", FOIL_GOLD[0], frustum(h0 + V(0, 0, 0.02), h0 + V(0, 0, 0.09), 0.08, 0.09, 16))
    m.add("vanes", "body", DARK, merge([rod(h0 + V(0, 0, 0.06), h0 + V(0.31 * math.cos(a), 0.31 * math.sin(a), 0.06), 0.006, 4) for a in (0.5, 2.6, 4.7)]))
    m.add("barrel-foil", "foil", FOIL_GOLD[2], frustum(V(-0.05, 0.05, -B / 2), V(-0.05, 0.05, -B / 2 - 0.55), 0.42, 0.42, 24))
    m.add("radiator", "body", WHITE, box((B / 2 + 0.035, -B / 2 + 0.12, 0), (0.02, 0.2, B - 0.04), faces="XyYzZ"))  # clear of the crinkled foil
    m.add("fittings", "body", "#D6D8D4", merge([box((sx * (B / 2 - 0.06), sy * (B / 2 - 0.06), B / 2 + 0.015), (0.08, 0.08, 0.03)) for sx in (-1, 1) for sy in (-1, 1)]))
    tracker(m, (-B / 2 - 0.01, 0.3, 0.3), (-1, 0.3, 0.4), up=(0, 0, 1), r=0.035)
    # one wing out of +X on a truss: array_wing with a long yoke, then two struts back to the box's corners
    tip = flib.array_wing(m, 1, B / 2, 3, 1.0, 0.9, (8, 9), yoke=0.6, gap=0.03, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                          line_col="#5A6A9A", sada_col=DARK, z=-0.2, thick=0.025, sada_r=0.06)
    m.add("truss", "body", "#D6D8D4", merge([rod((B / 2, sy * 0.35, -0.2), (B / 2 + 1.0, 0, -0.2), 0.012, 4) for sy in (-1, 1)]))
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
