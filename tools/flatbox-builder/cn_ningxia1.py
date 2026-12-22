"""Ningxia-1 (Zhongzi 1-01..1-05 and 2-01..2-05), Ningxia Jingui Information Technology's radio-spectrum monitoring smallsats,
built by DFH Satellite Co. (CAST) and launched five at a time on Long March 6 in November 2019 and July 2021.

Metres, the app's axes: the tall body along Z (+Z the Earth face, the top of the photographed craft), the two wings along X, the
cells to +Y (the stowed panel lies on that face before launch), the white bolted radiator to -Y.

PUBLISHED: Gunter's Space Page (zhongzi.htm): ten craft of one design, built by DFH Satellite Co. Ltd of CAST for Ningxia Jingui,
reported as a commercial RF spectrum monitoring system; solar array and batteries; mass 100 kg ?. GCAT (McDowell, CC BY 4.0):
maker DFHZ, bus NX-1, 100 kg, "Box + 2 pan?".
READ OFF PICTURES, LOOKED AT ONLY: two hall photographs on Gunter's page (a row of the craft in the clean room, and the stack being
encapsulated on the dispenser): a tall box, its broad face a white radiator plate dotted with bolt heads and two small grey boxes,
its side faces in crinkled gold blanket; a white rounded antenna sticking out of the upper side; a gold-wrapped box low on the
same side; on the back the stowed solar panel, black cells in a white hold-down frame with a yoke; a white bracket on the top;
the craft stand about as tall as the people round them.
OURS (not published): the body's 0.55 x 0.6 x 1.25 m read against the people, the two wings of one 0.6 x 1.1 m panel each (one
panel is seen stowed; GCAT gives two), the antennas on the Earth deck (not seen), every part's size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from lib import cell_panel
import cn_clear  # noqa: E402

FILE_ID = "ningxia-1"
BX, BY, BZ = 0.55, 0.6, 1.25
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
CELL = "#1A1F2C"
SUB = "#2A2D33"
BOLT = "#6F7680"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXY", seed=5, cut=0.14, crinkle=0.016, panels=(1, 2))
    # -Y: the white radiator plate dotted with bolt heads, two small grey boxes
    fy = -BY / 2 - 0.008
    m.add("radiator", "body", WHITE, box((0, fy, 0), (BX - 0.02, 0.014, BZ - 0.02)))
    bolts = [box((-BX / 2 + 0.06 + (BX - 0.12) * i / 5, fy - 0.009, -BZ / 2 + 0.08 + (BZ - 0.16) * j / 11), (0.012, 0.006, 0.012)) for i in range(6) for j in range(12)]
    m.add("bolts", "body", BOLT, merge(bolts))
    m.add("rad-box", "body", GREY, merge([box((0.12, fy - 0.04, z), (0.07, 0.05, 0.07)) for z in (0.05, -0.08)]))
    # -X side: the white rounded antenna high up, a gold-wrapped box low down
    a = V(-BX / 2 - 0.01, -0.08, 0.32)
    m.add("antenna-mount", "body", GREY, box(a + V(-0.04, 0, 0), (0.08, 0.16, 0.16)))
    m.add("antenna-radome", "body", WHITE, frustum(a + V(-0.08, 0, 0), a + V(-0.3, 0, 0), 0.15, 0.13, 16))
    m.add("antenna-cap", "body", WHITE, sphere(a + V(-0.3, 0, 0), 0.13, 5, 16, top=90, axis=(-1, 0, 0)))
    m.add("side-box", "foil", FOIL_GOLD[2], box((-BX / 2 - 0.1, -0.12, -0.42), (0.2, 0.26, 0.2)))
    # the Earth deck (+Z): silver blanket, the white bracket, patch antennas and an omni
    blanket(m, "deck", (0, 0, BZ / 2 + 0.01), (1, 0, 0), (0, 1, 0), BX - 0.04, BY - 0.04, FOIL_SILVER, seed=11, cut=0.1, crinkle=0.008, panels=(1, 1))
    m.add("bracket", "body", WHITE, merge([box((sx * 0.18, 0.2, BZ / 2 + 0.06), (0.03, 0.04, 0.1)) for sx in (-1, 1)] + [box((0, 0.2, BZ / 2 + 0.11), (0.39, 0.04, 0.03))]))
    m.add("patch", "body", "#C9CED6", merge([box((sx * 0.13, -0.12, BZ / 2 + 0.025), (0.13, 0.13, 0.015)) for sx in (-1, 1)]))
    m.add("omni", "body", WHITE, rod((0.2, -0.24, BZ / 2), (0.2, -0.24, BZ / 2 + 0.25), 0.01, 5))
    tracker(m, V(-0.2, -0.25, BZ / 2 - 0.05), (-0.4, -0.6, -1), up=(1, 0, 0), r=0.03)
    # the far end (-Z): separation ring, thruster
    m.add("sep-ring", "body", GREY, frustum((0, 0, -BZ / 2 - 0.005), (0, 0, -BZ / 2 - 0.06), 0.17, 0.17, 20, caps=False))
    m.add("sep-ring", "body", GREY, disc((0, 0, -BZ / 2 - 0.06), (0, 0, -1), 0.19, 20, r_in=0.15))
    # THE WINGS: one panel each side on a short yoke from the +Y edge, cells to +Y
    pw, ph = 0.6, 1.1
    for s in (-1, 1):
        x0 = s * (BX / 2 + 0.02)
        y0 = BY / 2 - 0.05
        xe = x0 + s * 0.18
        m.add("yoke", "body", WHITE, merge([rod((x0, y0, dz), (xe, y0, dz * 1.8), 0.014, 5) for dz in (-0.18, 0.18)] + [rod((xe, y0, -0.35), (xe, y0, 0.35), 0.012, 5)]))
        for role, col, mesh in cell_panel((xe + s * (pw / 2 + 0.01), y0, 0.0), (1, 0, 0), (0, 0, -1), pw, ph, (6, 11), 0.008, SUB, cell_col=CELL, thick=0.02, back_col=SUB, border=0.03):
            m.add("solar-panel" if role == "solar-panel" else "panel-frame", role, col, mesh)
        m.add("panel-holddown", "body", WHITE, merge([box((xe + s * (pw / 2 + 0.01) + dx, y0 + 0.014, dz), (0.04, 0.012, 0.04)) for dx in (-0.25, 0.25) for dz in (-0.5, 0.5)]))
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#1A2230"): CELL, (None, "#C9CED6"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
