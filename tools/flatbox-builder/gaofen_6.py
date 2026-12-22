"""Gaofen 6 (SAST's 1 064 kg CAST2000-bus imager with a 16 m wide-field camera, GAOFEN-6): forge #174.

Metres, the app's axes for a satellite: the cameras to the Earth (+Z), the wings along X with their cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 1 064 kg, CAST2000 bus, SAST, two deployable solar arrays; a 2/8 m panchromatic and
multispectral camera over more than 90 km and a 16 m wide-angle camera over 800 km, both three-mirror anastigmats; launched 2 June
2018 on a CZ-2D from Jiuquan.
READ OFF A DRAWING, LOOKED AT ONLY (an engineering drawing as Gunter's Space Page prints it, in flat CAD colours that are not the
craft's; not free, in no file): a box with an open bay on the Earth side; a tall camera housing standing on the deck with a wide-angle
unit beside it and small hoods on top; two legs with round pads under the foot; two wings of three panels on yokes. The colours here
are ours: gold foil for the body and grey for the cameras, as on the CAST2000 craft that were photographed.
OURS (not published): every size and every colour.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-6"
DARK = "#2A2D33"
CELL = "#1E2230"


def build():
    m = Model("gaofen-6")
    flib.blanket_box(m, "body-foil", (0, 0, 0.1), (1.3, 1.1, 0.9), FOIL_GOLD, seed=96, panels=(2, 2))
    m.add("bay", "body", "#3A3F48", box((0, -0.3, 0.585), (1.0, 0.4, 0.02), faces="ZxXyY"))
    # the camera housings on the deck (-Z side is the deck here: the cameras look down through the bay, housings stand up into -Z)
    flib.blanket_box(m, "camera-blanket", (-0.05, 0.05, -0.65), (0.55, 0.6, 0.6), FOIL_SILVER, seed=97, panels=(1, 1))
    flib.blanket_box(m, "wide-blanket", (0.45, 0.1, -0.5), (0.3, 0.5, 0.3), FOIL_SILVER, seed=98, panels=(1, 1))
    m.add("hoods", "body", "#9AA1AB", merge([frustum((x, y, -0.95), (x, y, -1.1), 0.06, 0.08, 10) for x, y in ((-0.15, 0.1), (0.05, 0.15))]))
    m.add("apertures", "mirror", "#1A2230", merge([disc((x, -0.3, 0.6), (0, 0, 1), 0.12, 14) for x in (-0.25, 0.2)]))
    for x in (-0.35, 0.3):
        m.add("leg", "body", "#9AA1AB", rod((x, -0.25, 0.55), (x, -0.3, 0.95), 0.03, 6))
        m.add("pad", "body", "#B07A3A", disc((x, -0.3, 0.96), (0, 0, 1), 0.1, 12))
    tracker(m, (0.5, -0.4, -0.36), (0.3, -0.3, -1), up=(1, 0, 0), r=0.04)
    for s in (-1, 1):
        flib.array_wing(m, s, s * 0.65, 3, 1.0, 0.75, (6, 8), yoke=0.3, gap=0.04, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                        line_col="#4A5070", sada_col=DARK, z=-0.1, thick=0.025, sada_r=0.07)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
