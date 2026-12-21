"""Gaofen 9 (CAST's sub-metre optical imagers, GAOFEN-9 01 to 05): forge #174.

Metres, the app's axes for a satellite: the telescope's long axis along Z, its aperture to the Earth (+Z); the three wings out of the
far (sky) end, cells away from the Earth.

PUBLISHED (Gunter's Space Page, read 2026-12-21): about 1 700 kg (marked uncertain there), CAST, three deployable fixed solar arrays
and batteries, sub-metre optical images; 01 launched 14 September 2015, 02 to 05 from May to August 2020.
READ OFF A PICTURE, LOOKED AT ONLY (the rendition of 9-04 as Gunter's Space Page prints it; not free, in no file): a long body, round
at one end and squared at the other, in pale speckled gold blanket with white radiator patches and a strip of light-blue cells on its
side; a white shroud ring round the far end with small antennas; three single blue wings out of the far end, spread at 120 degrees.
OURS (not published): every size: the 1.3 m width, the 2.4 m length, the 1.5 x 1.0 m wings.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-9"
DARK = "#2A2D33"
CELL = "#2F3FA8"
SPECK = ("#C8BE8A", "#BCB27E", "#D4CA98")
WHITE = "#E4E6E3"


def build():
    m = Model("gaofen-9")
    # the body: an octagonal barrel (round end, to the Earth) on a square box (the far end)
    m.add("barrel", "foil", SPECK[0], frustum((0, 0, 1.2), (0, 0, 0.0), 0.66, 0.66, 8, caps=True))
    m.add("barrel-band", "foil", SPECK[1], frustum((0, 0, 0.55), (0, 0, 0.65), 0.672, 0.672, 8, caps=False))
    flib.blanket_box(m, "box-blanket", (0, 0, -0.55), (1.3, 1.3, 1.1), SPECK, faces="xXyYz", seed=53, panels=(2, 2))
    m.add("radiators", "body", WHITE, merge([box((0.66, 0, 0.6), (0.01, 0.7, 0.8), faces="X"), box((0, -0.69, -0.5), (0.8, 0.02, 0.6), faces="yxXzZ")]))
    # the side strip of light-blue cells
    m.add("side-cells", "solar-panel", "#8FA6D9", merge([grid((-0.665, -0.25 + 0.17 * j, 0.3 + 0.2 * i), (0, 1, 0), (0, 0, 1), 0.15, 0.18) for i in range(4) for j in range(3)]))
    m.add("aperture", "mirror", "#1A2230", disc((0, 0, 1.205), (0, 0, 1), 0.5, 24))
    m.add("aperture-ring", "body", DARK, torus((0, 0, 1.205), (0, 0, 1), 0.55, 0.025, 24, 4))
    # the white shroud ring round the far end, with antennas
    m.add("shroud", "body", WHITE, frustum((0, 0, -1.1), (0, 0, -1.4), 0.95, 0.85, 32, caps=False))
    m.add("shroud-deck", "body", "#D7D9D6", disc((0, 0, -1.15), (0, 0, -1), 0.95, 32))
    m.add("antennas", "body", DARK, merge([frustum((x, y, -1.15), (x, y, -1.3), 0.02, 0.012, 8) for x, y in ((0.3, 0.3), (-0.35, 0.2), (0.1, -0.4))]))
    tracker(m, (0.6, 0.6, -0.9), (1, 1, -0.5), up=(0, 0, 1), r=0.045)
    # three single wings out of the far end, at 120 degrees, cells away from the Earth (-Z)
    for k in range(3):
        a = math.radians(90 + 120 * k)
        d = V(math.cos(a), math.sin(a), 0)
        side = V(-d[1], d[0], 0)
        root = d * 0.95 + V(0, 0, -1.2)
        m.add("wing-arm", "body", "#C9CED4", rod(root, root + d * 0.2, 0.025, 6))
        c = root + d * (0.2 + 0.75)
        Rm = np.stack([d, side, np.cross(d, side)], axis=1)
        m.add("wing-frame", "body", "#C9CED4", box(c, (1.5, 1.0, 0.025), Rm, faces="xXyYz"))
        m.add("wing-back", "body", DARK, box(c, (1.5, 1.0, 0.025), Rm, faces="Z"))
        n = np.cross(d, side)
        m.add("solar-panel", "solar-panel", CELL, merge([grid(c - n * 0.017 + d * (-0.7 + 0.1 * (i + 0.5)) + side * (-0.46 + 0.092 * (j + 0.5)), side, d, 0.085, 0.092)
                                                         for i in range(14) for j in range(10)]))
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
