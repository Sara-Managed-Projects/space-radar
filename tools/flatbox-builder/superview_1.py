"""SuperView-1 (GaoJing-1) 03, CAST's 0.5 m imager on the CAST3000B bus (SUPERVIEW-1 03): forge #174.

Metres, the app's axes for a satellite: the camera's barrel to the Earth (+Z), the wings along X with their cells on -Z.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 560 kg, CAST3000B, CAST, two deployable solar arrays, 0.5 m panchromatic and 2 m
multispectral; four launched in pairs on 28 December 2016 and 9 January 2018; only 03 is in today's catalogue.
READ OFF A PICTURE, LOOKED AT ONLY (the rendition as Gunter's Space Page prints it; not free, in no file): a box in yellow-gold foil; a
white dome in a silver ring on the sky deck; a black camera barrel out of the Earth face; a white panel and two black ports on one
side; two wings of two blue panels, each held by a thin strut back to the box's foot.
OURS (not published): every size: the 1.2 x 1.1 x 0.9 m box, the barrel's 0.32 m radius and 0.7 m length, the 1.2 x 0.9 m panels.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "superview-1"
DARK = "#2A2D33"
YGOLD = ("#D9B52E", "#C9A426", "#E2C140")
CELL = "#3A4FA8"


def build():
    m = Model("superview-1")
    flib.blanket_box(m, "body-foil", (0, 0, 0), (1.2, 1.1, 0.9), YGOLD, seed=101, panels=(2, 2))
    m.add("barrel", "body", "#1C1E22", frustum((0.05, 0, 0.45), (0.05, 0, 1.15), 0.32, 0.32, 20, caps=False))
    m.add("barrel-band", "body", "#3A3F48", frustum((0.05, 0, 0.75), (0.05, 0, 0.8), 0.33, 0.33, 20, caps=False))
    m.add("aperture", "mirror", "#1A2230", disc((0.05, 0, 1.14), (0, 0, 1), 0.3, 20))
    m.add("ring", "body", "#C9CED4", torus((0, 0, -0.47), (0, 0, -1), 0.3, 0.025, 24, 4))
    m.add("dome", "body", "#E4E6E3", sphere((0, 0, -0.45), 0.24, 6, 16, top=True, axis=(0, 0, -1)))
    m.add("side-panel", "body", "#E4E6E3", box((0.1, -0.585, 0.15), (0.6, 0.02, 0.35), faces="yxXzZ"))
    m.add("ports", "body", "#1C1E22", merge([box((x, -0.57, 0.2), (0.14, 0.04, 0.14)) for x in (-0.05, 0.3)]))
    m.add("whip", "body", "#E4E6E3", frustum((0.45, -0.5, 0.45), (0.5, -0.55, 0.6), 0.03, 0.05, 8))
    tracker(m, (-0.45, 0.45, -0.46), (-0.3, 0.3, -1), up=(1, 0, 0), r=0.04)
    for s in (-1, 1):
        tip = flib.array_wing(m, s, s * 0.6, 2, 1.2, 0.9, (8, 10), yoke=0.15, gap=0.04, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                              line_col="#7A8AD0", sada_col=DARK, z=-0.25, thick=0.025, sada_r=0.06)
        m.add("strut", "body", "#C9CED4", rod((s * 0.6, 0.3, 0.4), (tip - s * 0.15, 0, -0.25 + 0.4), 0.008, 4))
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
