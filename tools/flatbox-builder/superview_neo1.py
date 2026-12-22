"""SuperView Neo-1 (Siwei Gaojing 1), China Siwei's 0.5 m optical satellites built by CAST (SUPERVIEW NEO-1 01 to 04): forge #174.

Metres, the app's axes for a satellite: the telescope's barrel on +Z (the Earth), the two wings along X with their cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 540 kg, CAST3000B bus (marked uncertain there), 0.5 m resolution, two deployable
fixed solar arrays; 01 and 02 launched 29 April 2022, 03 and 04 on 27 February 2025.
READ OFF A PICTURE, LOOKED AT ONLY (CAST's rendition as Gunter's Space Page prints it; not free, in no file): a gold-foil box with
a gold-foiled telescope barrel standing out of its Earth face; two wings of two dark square panels each, held by thin struts from
the box to the panels' far corners; a slanted silver radiator on one side; small boxes and antennas.
OURS (not published): every size: the 1.1 x 1.0 x 0.9 m box, the barrel's 0.36 m radius and 0.85 m length, the 1.05 m panels.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "superview-neo1"
BX, BY, BZ = 1.1, 1.0, 0.9
DARK = "#2A2D33"
SILVER = "#C9D0D8"
CELL = "#1A1E28"


def build():
    m = Model("superview-neo1")
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, seed=21, panels=(2, 2))
    b0 = V(0.05, 0, BZ / 2)
    m.add("barrel-foil", "foil", FOIL_GOLD[1], frustum(b0, b0 + V(0, 0, 0.85), 0.36, 0.36, 28, caps=False))
    m.add("barrel-bands", "body", FOIL_GOLD[0], merge([frustum(b0 + V(0, 0, z), b0 + V(0, 0, z + 0.03), 0.37, None, 28, caps=False) for z in (0.3, 0.6)]))
    m.add("barrel-rim", "body", DARK, frustum(b0 + V(0, 0, 0.85), b0 + V(0, 0, 0.88), 0.37, 0.37, 28, caps=False))
    m.add("aperture", "mirror", "#1A2230", disc(b0 + V(0, 0, 0.8), (0, 0, 1), 0.34, 28))
    # the slanted silver radiator on -Y and the small boxes on +Y
    R = rot((1, 0, 0), 25)
    m.add("radiator", "body", SILVER, box((0.1, -BY / 2 - 0.12, 0.1), (0.7, 0.02, 0.6), R))
    m.add("radiator-arm", "body", DARK, merge([rod((x, -BY / 2, 0.35), (x, -BY / 2 - 0.2, 0.3), 0.01, 4) for x in (-0.2, 0.4)]))
    m.add("boxes", "body", "#E4E6E3", merge([box((x, BY / 2 + 0.05, 0.25), (0.14, 0.1, 0.12)) for x in (-0.3, -0.12)]))
    tracker(m, (0.3, BY / 2 + 0.01, 0.3), (0.2, 1, 0.6), up=(0, 0, 1), r=0.04)
    m.add("antennas", "body", DARK, merge([frustum((x, y, -BZ / 2), (x, y, -BZ / 2 - 0.1), 0.02, 0.012, 8) for x, y in ((0.4, 0.35), (-0.4, -0.35), (0.4, -0.35))]))
    m.add("x-band", "body", "#E4E6E3", frustum((-0.35, 0.3, BZ / 2), (-0.35, 0.3, BZ / 2 + 0.12), 0.05, 0.07, 12))
    # two wings of two dark panels, struts from the box to the panels' far ends
    for s in (-1, 1):
        tip = flib.array_wing(m, s, s * BX / 2, 2, 1.05, 1.0, (8, 8), yoke=0.25, gap=0.03, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                              line_col="#5A6070", sada_col=DARK, z=-0.15, thick=0.025, sada_r=0.08)
        m.add("strut", "body", DARK, merge([rod((s * BX / 2, 0, -0.15 + k * 0.42), (tip - s * 0.1, 0, -0.15 + k * 0.48), 0.008, 4) for k in (-1, 1)]))
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
