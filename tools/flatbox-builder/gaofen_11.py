"""Gaofen 11 (China's high-resolution optical imagers, GAOFEN-11 01 to 05): forge #174.

Metres, the app's axes for a satellite: the long telescope along Z with its aperture to the Earth (+Z), the two wings along X out of
the wide service box at the far end, cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 3 000 kg, a high-resolution optical Earth-observation satellite, solar arrays and
batteries; launched on CZ-4B from Taiyuan, 31 July 2018, 7 September 2020, 20 November 2021, 27 December 2022, 19 July 2024.
READ OFF A PICTURE, LOOKED AT ONLY (the rendition as Gunter's Space Page prints it, a frame from a television broadcast; not free, in
no file): a long grey column, square in section, below a wider grey service box; two square blue panels out of the box's sides near
its far end; two round dark ports on the far deck; small brackets on the column's sides.
OURS (not published): every size: the 1.6 x 1.4 x 1.8 m box, the 1.1 m column 3.6 m long, the 2.0 x 2.0 m panels.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-11"
DARK = "#2A2D33"
GREY = ("#A9B0BA", "#9AA2AD", "#B7BDC6")
CELL = "#2438B0"


def build():
    m = Model("gaofen-11")
    flib.blanket_box(m, "box-blanket", (0, 0, -0.9), (1.6, 1.4, 1.8), GREY, seed=61, panels=(2, 2), crinkle=0.008)
    flib.blanket_box(m, "column-blanket", (0, 0, 1.8), (1.1, 1.1, 3.6), GREY, faces="xXyYZ", seed=62, panels=(1, 3), crinkle=0.008)
    m.add("column-step", "body", GREY[1], box((0, 0, 0.05), (1.25, 1.2, 0.1)))
    m.add("aperture", "mirror", "#1A2230", disc((0, 0, 3.605), (0, 0, 1), 0.45, 24))
    m.add("aperture-ring", "body", DARK, torus((0, 0, 3.605), (0, 0, 1), 0.48, 0.02, 24, 4))
    m.add("ports", "body", "#1C1E22", merge([frustum((x, 0.3, -1.8), (x, 0.3, -1.86), 0.12, 0.12, 14) for x in (-0.22, 0.22)]))
    m.add("brackets", "body", "#D7D9D6", merge([box((sx * 0.58, 0, z), (0.08, 0.2, 0.12)) for sx in (-1, 1) for z in (0.6, 1.8)]))
    m.add("panel-boxes", "body", "#C9CED4", merge([box((x, -0.71, z), (0.3, 0.02, 0.2)) for x, z in ((-0.4, -0.5), (0.3, -0.3))]))
    tracker(m, (0.6, 0.55, -1.81), (0.4, 0.4, -1), up=(1, 0, 0), r=0.045)
    m.add("antenna", "body", "#E4E6E3", frustum((-0.5, -0.4, -1.8), (-0.5, -0.4, -1.98), 0.03, 0.02, 8))
    for s in (-1, 1):
        flib.array_wing(m, s, s * 0.8, 1, 2.0, 2.0, (12, 12), yoke=0.12, gap=0.04, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                        line_col="#4E62C8", sada_col=DARK, z=-1.2, thick=0.03, sada_r=0.08)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
