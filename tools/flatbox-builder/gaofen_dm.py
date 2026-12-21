"""Gaofen Duomo (GF DM, SuperView 2; GAOFEN DUOMO (GFDM)): forge #174.

Metres, the app's axes for a satellite: the camera's barrel to the Earth (+Z), the wings along X with their cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): about 2 400 kg (marked uncertain there), solar arrays and batteries; launched 3 July
2020 on a CZ-4B from Taiyuan.
READ OFF A PICTURE, LOOKED AT ONLY (the rendition as Gunter's Space Page prints it, a frame from a television broadcast; not free, in no
file): a box crowded with yellow-green and grey units on the sky end; a grey drum below it, as long as the box, with bands and a dark
foot; three legs with pads round the foot; two wings of three dark panels.
OURS (not published): every size: the 1.5 x 1.3 x 1.0 m box, the drum's 0.6 m radius and 1.2 m length, the 1.5 x 0.8 m panels.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-dm"
DARK = "#2A2D33"
CELL = "#1E2340"


def build():
    m = Model("gaofen-dm")
    m.add("box", "body", "#C8D040", box((0, 0, -0.5), (1.5, 1.3, 1.0)))
    m.add("units", "body", "#A9B0B8", merge([box((x, sy * 0.66, z), (0.3, 0.06, 0.25)) for x, z in ((-0.45, -0.75), (0.0, -0.4), (0.45, -0.7), (-0.3, -0.25)) for sy in (-1, 1)]))
    m.add("units-green", "body", "#6CB04A", merge([box((x, 0.67, z), (0.18, 0.04, 0.16)) for x, z in ((0.3, -0.25), (-0.55, -0.45))]))
    m.add("red-unit", "body", "#C03A3A", box((0.15, 0.67, -0.55), (0.12, 0.04, 0.12)))
    m.add("deck-rails", "body", "#5A6070", merge([box((0, y, -1.01), (1.5, 0.05, 0.02)) for y in (-0.4, 0, 0.4)]))
    m.add("drum", "body", "#B9BEC4", frustum((0, 0, 0.0), (0, 0, 1.2), 0.6, 0.6, 20, caps=False))
    m.add("drum-bands", "body", "#9AA1AB", merge([frustum((0, 0, z), (0, 0, z + 0.04), 0.61, 0.61, 20, caps=False) for z in (0.35, 0.8)]))
    m.add("drum-foot", "body", "#3A3F48", frustum((0, 0, 1.2), (0, 0, 1.28), 0.6, 0.55, 20))
    m.add("aperture", "mirror", "#1A2230", disc((0, 0, 1.285), (0, 0, 1), 0.45, 20))
    for k in range(3):
        a = math.radians(30 + 120 * k)
        p0 = V(0.55 * math.cos(a), 0.55 * math.sin(a), 0.9)
        p1 = V(0.8 * math.cos(a), 0.8 * math.sin(a), 1.45)
        m.add("leg", "body", "#C9CED4", rod(p0, p1, 0.025, 6))
        m.add("pad", "body", "#3A3F48", disc(p1 + V(0, 0, 0.01), (0, 0, 1), 0.08, 10))
    tracker(m, (0.5, -0.5, -1.01), (0.3, -0.3, -1), up=(1, 0, 0), r=0.04)
    for s in (-1, 1):
        flib.array_wing(m, s, s * 0.75, 3, 1.5, 0.8, (6, 10), yoke=0.25, gap=0.05, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                        line_col="#4A5070", sada_col=DARK, z=-0.5, thick=0.03, sada_r=0.07)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
