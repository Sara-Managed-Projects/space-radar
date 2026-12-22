"""Gaofen 8 (CASC's high-resolution optical imager, GAOFEN-8): forge #174.

Metres, the app's axes for a satellite: the telescope's housing to the Earth (+Z), the wings along X with their cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): about 2 400 kg (marked uncertain there), CASC, deployable solar arrays and batteries,
a high-resolution optical imager; launched 26 June 2015 on a CZ-4B from Taiyuan.
READ OFF A PICTURE, LOOKED AT ONLY (the rendition as Gunter's Space Page prints it, a frame from a television broadcast; not free, in no
file): a box in yellow blanket with a white band and an open bay in one face; a grey telescope housing, square in section, out of the
foot; a red-brown dish on a mast on the top; two wings of three dark panels; small fittings.
OURS (not published): every size: the 1.4 x 1.3 x 1.2 m box, the 0.7 x 0.6 x 1.0 m housing, the 1.3 x 1.0 m panels.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-8"
DARK = "#2A2D33"
YEL = ("#D8C83A", "#CABA30", "#E2D44A")
CELL = "#2A2C48"


def build():
    m = Model("gaofen-8")
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (1.4, 1.3, 1.2), YEL, seed=94, panels=(2, 2), crinkle=0.008)
    m.add("band", "body", "#E4E6E3", box((0, 0, -0.1), (1.46, 1.36, 0.12), faces="xXyYzZ"))
    m.add("bay", "body", "#3A3F48", box((0.0, -0.69, 0.2), (0.7, 0.02, 0.5), faces="yxXzZ"))
    m.add("bay-unit", "body", "#8E959F", box((0.0, -0.6, 0.2), (0.4, 0.1, 0.3)))
    m.add("housing", "body", "#A9AEB4", box((0.1, 0.1, 1.1), (0.7, 0.6, 1.0)))
    m.add("housing-edge", "body", "#8E959F", box((0.1, 0.1, 1.61), (0.72, 0.62, 0.02)))
    m.add("aperture", "mirror", "#1A2230", box((0.1, 0.1, 1.63), (0.5, 0.42, 0.01), faces="ZxXyY"))
    m.add("mast", "body", "#C9CED4", rod((-0.2, 0.2, -0.6), (-0.1, 0.25, -1.2), 0.025, 6))
    m.add("dish", "body", "#B0553A", frustum((-0.1, 0.25, -1.2), (-0.08, 0.26, -1.3), 0.05, 0.22, 16))
    m.add("fittings", "body", "#E4E6E3", merge([box((x, y, -0.61), (0.1, 0.1, 0.03)) for x, y in ((0.5, 0.5), (-0.5, -0.45), (0.5, -0.45))]))
    m.add("whip", "body", DARK, rod((0.6, -0.6, 0.6), (0.8, -0.8, 0.8), 0.015, 4))
    tracker(m, (0.45, 0.4, -0.61), (0.3, 0.3, -1), up=(1, 0, 0), r=0.04)
    for s in (-1, 1):
        flib.array_wing(m, s, s * 0.7, 3, 1.3, 1.0, (7, 8), yoke=0.35, gap=0.05, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                        line_col="#565A80", sada_col=DARK, z=-0.3, thick=0.03, sada_r=0.07)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
