"""Gaofen 7 (CAST's stereo-mapping imagers, GAOFEN-7 01 and 02): forge #174.

Metres, the app's axes for a satellite: the camera module's apertures to the Earth (+Z), the two wings along X, cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 2 400 kg, CAST, solar arrays and batteries; 01 launched 3 November 2019, 02 on 11
December 2026, both on CZ-4B from Taiyuan.
READ OFF A PICTURE, LOOKED AT ONLY (the rendition as Gunter's Space Page prints it; not free, in no file): a big box in yellow-gold foil
with grey radiator patches; a smaller gold camera module on one end with two round lenses and grey boxes; two wings of four dark
panels with gold bus bars on long yokes; two small dark dishes and posts on the top.
OURS (not published): every size: the 1.8 x 1.4 x 1.4 m box, the 0.9 m camera module, the 1.2 x 1.0 m panels.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-7"
DARK = "#2A2D33"
YGOLD = ("#D9B52E", "#C9A426", "#E2C140")
GREY = "#9AA1AB"
CELL = "#22252E"


def build():
    m = Model("gaofen-7")
    flib.blanket_box(m, "body-foil", (0, 0, 0), (1.4, 1.8, 1.4), YGOLD, seed=71, panels=(2, 2))
    # the radiators stand clear of the crinkled foil (no coplanar layers): a face that close to the film fought it in the app
    m.add("radiators", "body", GREY, merge([box((0.735, y, z), (0.02, 0.4, 0.35), faces="XyYzZ") for y, z in ((-0.5, -0.2), (0.3, 0.3))] +
                                           [box((-0.735, y, z), (0.02, 0.35, 0.4), faces="xyYzZ") for y, z in ((0.4, -0.2), (-0.3, 0.3))]))
    # the camera module on +Y, angled lenses to the Earth
    flib.blanket_box(m, "camera-foil", (0, 1.35, 0.2), (1.1, 0.9, 1.0), YGOLD, seed=72, panels=(2, 2))
    for x, tilt in ((-0.25, -1), (0.25, 1)):
        b = V(x, 1.35 + tilt * 0.12, 0.7)
        m.add("lens-hood", "body", "#2E3238", frustum(b, b + V(0, tilt * 0.06, 0.18), 0.13, 0.14, 16, caps=False))
        m.add("lens", "mirror", "#1A2230", disc(b + V(0, tilt * 0.05, 0.15), (0, 0, 1), 0.12, 16))
    m.add("camera-boxes", "body", "#C3C9D0", merge([box((0.6, 1.3, 0.0), (0.04, 0.3, 0.3)), box((-0.3, 1.85, 0.1), (0.25, 0.04, 0.25))]))
    m.add("harness", "body", "#B9BEC6", rod((0.56, 0.95, -0.5), (0.56, 1.05, 0.6), 0.025, 6))
    # the top: two dark dishes on posts, whips
    for x, y in ((-0.35, -0.55), (-0.15, -0.2)):
        m.add("dish-post", "body", "#C9CED4", rod((x, y, -0.7), (x, y, -0.85), 0.02, 6))
        m.add("dish", "body", "#1C1E22", frustum((x, y, -0.85), (x, y, -0.92), 0.05, 0.11, 14))
    m.add("whips", "body", "#E4E6E3", merge([rod((x, y, -0.7), (x, y, -0.95), 0.012, 4) for x, y in ((0.4, -0.6), (0.3, 0.4))]))
    tracker(m, (0.45, 1.6, -0.31), (0.3, 0.4, -1), up=(1, 0, 0), r=0.04)
    for s in (-1, 1):
        flib.array_wing(m, s, s * 0.7, 4, 1.2, 1.0, (5, 7), yoke=0.5, gap=0.04, cell_col=CELL, frame_col="#B9BEC6", back_col="#3A3F48",
                        line_col="#B8913E", sada_col=DARK, z=0.0, thick=0.03, sada_r=0.08)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
