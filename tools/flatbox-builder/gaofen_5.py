"""Gaofen 5 and 5-02 (SAST's hyperspectral and atmosphere satellites on the SAST-5000B bus, GAOFEN-5 01 and 02): forge #174.

Metres, the app's axes for a satellite: the instruments' apertures to the Earth (+Z), the one wing out of +X on a truss, cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 2 700 kg, SAST-5000B bus, SAST; one deployable solar array; six instruments (AHSI,
VIMS, GMI, AIUS, EMI, DPC); launched 8 May 2018 and 7 September 2021 on CZ-4C.
READ OFF A PICTURE, LOOKED AT ONLY (the rendition as Gunter's Space Page prints it; not free, in no file): a tall box with a silver-
blanketed top deck and pale-gold blanket sides crowded with instrument boxes and dark apertures; legs and fittings under the foot;
ONE long wing of four blue panels standing off one corner on a two-legged truss.
OURS (not published): every size: the 1.7 x 1.5 x 1.6 m box, the instrument boxes, the 1.5 x 1.3 m panels, the truss.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-5"
DARK = "#2A2D33"
PALE = ("#CFC28A", "#C2B57C", "#DACD98")
CELL = "#2E3C8E"


def build():
    m = Model("gaofen-5")
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (1.7, 1.5, 1.6), PALE, faces="xXyYZ", seed=81, panels=(2, 2))
    flib.blanket_box(m, "deck-blanket", (0, 0, -0.81), (1.7, 1.5, 0.02), FOIL_SILVER, faces="z", seed=82, panels=(2, 2))
    # instrument boxes on the -Y face and the Earth face, each with a dark aperture
    for x, z, w, h in ((-0.45, -0.35, 0.5, 0.35), (0.25, -0.35, 0.55, 0.35), (-0.45, 0.25, 0.5, 0.6), (0.3, 0.3, 0.6, 0.6)):
        m.add("instrument", "foil", PALE[1], box((x, -0.85, z), (w, 0.2, h)))
        m.add("instrument-port", "body", "#1C1E22", box((x - w / 4, -0.955, z - h / 4), (w * 0.35, 0.01, h * 0.3), faces="y"))
    m.add("earth-ports", "mirror", "#1A2230", merge([disc((x, y, 0.805), (0, 0, 1), 0.1, 14) for x, y in ((-0.4, -0.3), (0.35, -0.3), (0.0, 0.3))]))
    m.add("legs", "body", "#C9CED4", merge([box((x, y, 0.88), (0.08, 0.08, 0.16)) for x in (-0.6, 0.0, 0.6) for y in (-0.55, 0.55)]))
    m.add("feet", "body", DARK, merge([box((x, y, 0.97), (0.14, 0.14, 0.03)) for x in (-0.6, 0.0, 0.6) for y in (-0.55, 0.55)]))
    tracker(m, (-0.7, 0.6, -0.82), (-0.4, 0.4, -1), up=(1, 0, 0), r=0.045)
    flib.array_wing(m, 1, 0.85, 4, 1.5, 1.3, (10, 12), yoke=0.7, gap=0.04, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                    line_col="#5A6AAE", sada_col=DARK, z=-0.55, thick=0.03, sada_r=0.08)
    m.add("truss", "body", "#3A3F48", merge([rod((0.85, sy * 0.6, -0.55), (0.85 + 0.9, 0, -0.55), 0.02, 4) for sy in (-1, 1)]))
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
