"""Gaofen 2 (China's 0.8 m imager on the CS-L3000A bus, GAOFEN-2): forge #174.

Metres, the app's axes for a satellite: the two cameras' apertures on the Earth face (+Z), the wings along X with their cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 2 100 kg, CS-L3000A bus, two deployable solar arrays; 0.8 m panchromatic over a
48 km swath and 3.2 m multispectral; launched 19 August 2014 on a CZ-4B from Taiyuan.
READ OFF A PICTURE, LOOKED AT ONLY (the rendition as Gunter's Space Page prints it; not free, in no file): a tall box in gold foil with
a dark top deck and grey patches; two gold camera barrels side by side out of the foot; four legs with round pads under the foot; two
wings of two big blue panels on short yokes; boxes and fittings on the sides.
OURS (not published): every size: the 1.4 x 1.3 x 1.6 m box, the barrels' 0.24 m radius, the 2.0 x 1.6 m panels.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-2"
DARK = "#2A2D33"
CELL = "#2A4CA8"


def build():
    m = Model("gaofen-2")
    flib.blanket_box(m, "body-foil", (0, 0, 0), (1.4, 1.3, 1.6), FOIL_GOLD, faces="xXyYZ", seed=91, panels=(2, 2))
    m.add("deck", "body", "#3A3F48", box((0, 0, -0.81), (1.4, 1.3, 0.02), faces="z"))
    m.add("grey-patches", "body", "#9AA1AB", merge([box((0.735, y, z), (0.02, 0.3, 0.25), faces="XyYzZ") for y, z in ((-0.3, -0.4), (0.35, 0.1))]))
    for x in (-0.28, 0.28):
        b = V(x, 0.1, 0.8)
        m.add("camera-barrel", "foil", FOIL_GOLD[2], frustum(b, b + V(0, 0, 0.35), 0.24, 0.24, 18, caps=False))
        m.add("camera-aperture", "mirror", "#1A2230", disc(b + V(0, 0, 0.33), (0, 0, 1), 0.22, 18))
    m.add("boxes", "foil", FOIL_GOLD[1], merge([box((x, -0.7, z), (0.3, 0.12, 0.22)) for x, z in ((-0.35, -0.3), (0.3, 0.3))]))
    for x, y in ((-0.5, -0.45), (0.5, -0.45), (-0.5, 0.5), (0.5, 0.5)):
        m.add("leg", "body", "#B07A3A", rod((x, y, 0.8), (x * 1.05, y * 1.05, 1.3), 0.03, 6))
        m.add("pad", "body", "#3A3F48", disc((x * 1.05, y * 1.05, 1.31), (0, 0, 1), 0.09, 12))
    m.add("antennas", "body", DARK, merge([frustum((x, y, -0.82), (x, y, -0.95), 0.025, 0.015, 8) for x, y in ((0.4, 0.4), (-0.45, -0.4))]))
    tracker(m, (0.5, -0.66, -0.5), (0.3, -1, -0.3), up=(0, 0, 1), r=0.04)
    for s in (-1, 1):
        flib.array_wing(m, s, s * 0.7, 2, 2.0, 1.6, (9, 11), yoke=0.3, gap=0.04, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                        line_col="#6A84C8", sada_col=DARK, z=-0.3, thick=0.03, sada_r=0.08)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
