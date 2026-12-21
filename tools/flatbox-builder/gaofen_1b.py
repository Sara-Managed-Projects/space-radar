"""Gaofen 1-02, 03 and 04 (SAST's 805 kg CAST2000-bus imagers launched three on one rocket, GAOFEN-1 02 to 04): forge #174.

Metres, the app's axes for a satellite: the two cameras' apertures on the Earth face (+Z), the wings along X with their cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 805 kg, CAST2000 bus, SAST; a smaller version of Gaofen 1 without its 16 m
wide-field cameras, so three fly on one CZ-4C (31 March 2018); a 2 m panchromatic and 8 m multispectral camera pair; two
deployable solar arrays.
READ OFF A PICTURE, LOOKED AT ONLY (the rendition as Gunter's Space Page prints it; not free, in no file): a box in gold foil with a
silver-blanketed top deck; two black camera barrels side by side out of one face with gold-foil collars; two dark-tipped thrusters on
struts at the foot's corners; two wings of three blue panels on long yokes out of the sides; small fittings.
OURS (not published): every size: the 1.2 x 1.1 x 1.0 m box, the barrels' 0.2 m radius and 0.45 m length, the 1.0 x 0.8 m panels.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-1b"
BX, BY, BZ = 1.2, 1.1, 1.0
DARK = "#2A2D33"
CELL = "#26348A"


def build():
    m = Model("gaofen-1b")
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXyYZ", seed=51, panels=(2, 2))
    flib.blanket_box(m, "deck-blanket", (0, 0, -BZ / 2 - 0.01), (BX, BY, 0.02), FOIL_SILVER, faces="z", seed=52, panels=(2, 2))
    # the two cameras: black barrels standing out of the Earth face, foil collars, dark apertures
    for x in (-0.23, 0.23):
        b = V(x, -0.05, BZ / 2)
        m.add("camera-collar", "foil", FOIL_GOLD[2], frustum(b, b + V(0, 0, 0.1), 0.23, 0.22, 20, caps=False))
        m.add("camera-barrel", "body", "#1C1E22", frustum(b + V(0, 0, 0.1), b + V(0, 0, 0.5), 0.2, 0.2, 20, caps=False))
        m.add("camera-aperture", "mirror", "#1A2230", disc(b + V(0, 0, 0.47), (0, 0, 1), 0.18, 20))
        m.add("camera-plate", "body", "#E4D27A", box(b + V(0, 0.24, 0.05), (0.14, 0.02, 0.12)))
    # thrusters on struts at the foot's corners
    for sx in (-1, 1):
        a = V(sx * 0.45, 0.45, BZ / 2)
        m.add("thruster-strut", "body", "#9AA1AB", rod(a, a + V(sx * 0.1, 0.1, 0.25), 0.02, 6))
        m.add("thruster", "body", "#1C1E22", frustum(a + V(sx * 0.1, 0.1, 0.25), a + V(sx * 0.12, 0.12, 0.38), 0.03, 0.06, 10))
    m.add("fittings", "body", "#E4E6E3", merge([box((x, -BY / 2 - 0.03, z), (0.12, 0.06, 0.08)) for x, z in ((-0.3, 0.2), (0.2, -0.1), (0.35, 0.3))]))
    m.add("antennas", "body", DARK, merge([frustum((x, y, -BZ / 2 - 0.02), (x, y, -BZ / 2 - 0.12), 0.025, 0.015, 8) for x, y in ((0.4, 0.4), (-0.45, -0.4))]))
    tracker(m, (0.45, -BY / 2 - 0.01, -0.3), (0.3, -1, -0.3), up=(0, 0, 1), r=0.04)
    for s in (-1, 1):
        flib.array_wing(m, s, s * BX / 2, 3, 1.0, 0.8, (8, 10), yoke=0.45, gap=0.04, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                        line_col="#6A78A8", sada_col=DARK, z=0.0, thick=0.025, sada_r=0.07)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
