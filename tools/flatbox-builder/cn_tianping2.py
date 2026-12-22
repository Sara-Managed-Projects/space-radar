"""Tianping-2B and Tianping-2C, the Zhejiang University pair of China's ground-equipment calibration smallsats, launched with
Tianping-2A on a Long March 11 on 30 March 2022.

Metres, the app's axes: the tall body along Z (+Z the Earth face), the broad cell-covered faces to +Y and -Y, the black face to -X,
the gold face with its small sensors to +X.

PUBLISHED: Gunter's Space Page (tianping-2.htm): experimental satellites for ground equipment calibration; 30 kg ? each (2B, 2C),
40 kg ? (2A). GCAT (McDowell, CC BY 4.0): 2B and 2C made by Zhejiang University (ZJUNI), 30 kg ?, 0.3 m, "Box+2 pan"; 2A by a
different maker and of another size (held, not drawn by this file).
READ OFF PICTURES, LOOKED AT ONLY: the launch-broadcast render of a Tianping-2 craft on Gunter's page (which of the three it shows
is not said): a tall box, one broad face covered with blue cells (5 across, 14 up) in a white grid, the next face black, the third
gold with a row of small dark stubs and a grey round window, a gold base crowded with small parts.
OURS (not published): the body's 0.3 x 0.3 x 0.5 m, cells on both broad faces (one is seen), every part's size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from lib import cell_panel
import cn_clear  # noqa: E402

FILE_ID = "tianping-2-zju"
BX, BY, BZ = 0.3, 0.3, 0.5
CELL = "#22335F"
GRIDW = "#D7DBDF"
BLACK = "#15171B"
DARK = "#1E2126"
GREY = "#8F97A3"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", BLACK, box((0, 0, 0), (BX, BY, BZ)))
    # +Y and -Y: blue cells in a white grid
    for sy in (-1, 1):
        for role, col, mesh in cell_panel((0, sy * (BY / 2 + 0.005), 0), (1, 0, 0), (0, 0, -sy), BX - 0.02, BZ - 0.03, (5, 14), 0.008, GRIDW, cell_col=CELL, thick=0.008, back_col=GRIDW, border=0.012):
            m.add("solar-panel" if role == "solar-panel" else "panel-frame", role, col, mesh)
    # +X: gold blanket with a row of small dark stubs and a grey round window
    blanket(m, "blanket", (BX / 2 + 0.006, 0, 0), (0, 1, 0), (0, 0, 1), BY - 0.02, BZ - 0.02, FOIL_GOLD, seed=4, cut=0.06, crinkle=0.006, panels=(1, 2))
    m.add("stubs", "body", DARK, merge([rod((BX / 2 + 0.01, 0.1, z), (BX / 2 + 0.06, 0.12, z), 0.008, 5) for z in np.linspace(-0.18, 0.18, 6)]))
    m.add("window", "body", "#A9B0B9", disc((BX / 2 + 0.014, 0.05, 0.03), (1, 0, 0), 0.035, 14))
    # the base (-Z): gold film and small parts, a separation ring
    blanket(m, "blanket", (0, 0, -BZ / 2 - 0.006), (0, 1, 0), (1, 0, 0), BY - 0.02, BX - 0.02, FOIL_GOLD, seed=7, cut=0.06, crinkle=0.006, panels=(1, 1))
    m.add("base-parts", "body", DARK, merge([box((dx, dy, -BZ / 2 - 0.025), (0.05, 0.03, 0.03)) for dx, dy in ((-0.08, 0.06), (0.05, -0.08), (0.09, 0.07), (-0.06, -0.07))]))
    m.add("sep-ring", "body", GREY, frustum((0, 0, -BZ / 2 - 0.012), (0, 0, -BZ / 2 - 0.035), 0.06, 0.06, 14, caps=False))
    # the top (+Z): patch antenna and a whip, a small sensor head
    m.add("patch", "body", GRIDW, box((0.04, 0.04, BZ / 2 + 0.006), (0.1, 0.1, 0.012)))
    m.add("whip", "body", GRIDW, rod((-0.1, -0.1, BZ / 2), (-0.1, -0.1, BZ / 2 + 0.2), 0.004, 4))
    m.add("sensor", "body", GREY, frustum((-0.08, 0.08, BZ / 2), (-0.08, 0.08, BZ / 2 + 0.04), 0.02, 0.025, 10))
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
