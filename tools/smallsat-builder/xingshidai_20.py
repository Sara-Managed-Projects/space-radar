"""XINGSHIDAI 20 ('Star Age 20', 'Huakai Tianxia'; smallsat batch, 22 Dec 2026): a ~25 kg microsatellite on ADA Space's (Chengdu Guoxing
Aerospace) XSD bus, launched 3 Feb 2024 with Xingshidai 18 and 19 and six others on a Jielong-3 (Smart Dragon 3) from a sea platform off
Yangjiang, Guangdong (NORAD 58918, 2024-024B), on the part library of tools/stage-builder/lib.py.

ILLUSTRATIVE FORM, NOT PHOTO-MATCHED. No photograph, render or drawing of an XSD-bus craft of this size was found that may be looked at: the
ADA Space pictures found show the 2025 computing satellites (a larger bus); the launch reports (China News 3 Feb 2024) list the satellites
only. So this is an honest form from published numbers.
NAME (for the label): 'a small box satellite with three solar panels'.
Sizes and facts: GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026): 'Huakai Tianxia / Xingshidai 20', 25 kg, length 0.3 m, diameter 0.3 m,
span 0.3 m, 'Box + 3 pan', owner GUOX (ADA Space), maker WEINA/GUOX, bus XSD (the same for Xingshidai 15, 16, 18, 19, 21, 22). Launch: China News
Service, 3 Feb 2024, https://www.chinanews.com.cn/gn/2024/02-03/10158235.shtml (read 22 Dec 2026): Xingshidai-18 to -20 on Jielong-3.
WHAT IS OURS (all of the shape): the 0.30 m cube, where the three panels go (two wings off +/-X and a third off the anti-Earth edge, all in the
plane of the +Y face, cells +Y; GCAT's 0.3 m span reads as stowed), body cells on +/-X and -Y, the Earth-facing camera, the patches and whips,
every size and colour.
Metres, the app's axes: Earth face +Z, wings out of +/-X, cells +Y.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
import cn_kit as K  # noqa: E402

FILE = "xingshidai-20"
KIND = "illustrative"
NAME = "a small box satellite with three solar panels"

SIZE = (0.30, 0.30, 0.30)
PANEL = (0.28, 0.28)


def build():
    m = Model("xingshidai-20")
    sx, sy, sz = SIZE
    for key in "xXyY":
        K.cells_on(m, SIZE, key, 0.045, 0.016)
    K.plain_faces(m, SIZE, "zZ", K.ALU)
    K.rails(m, SIZE, 0.012)
    y = sy / 2 - 0.006      # the panels hang in the plane of the +Y face, hinged at its edges
    for s in (-1, 1):
        K.wing(m, s, sx / 2, y + 0.016, 0.0, PANEL[0], PANEL[1], (6, 6), yoke=0.006, thick=0.01, border=0.01, gap=0.004)
    # the third panel, off the anti-Earth (-Z) edge of the +Y face
    zc = -sz / 2 - 0.006 - PANEL[1] / 2
    for role, col, mesh in lib.cell_panel((0, y + 0.016, zc), (0, 0, 1), (1, 0, 0), PANEL[1], PANEL[0], (6, 6), 0.004, K.SUB, cell_col=K.CELL,
                                          thick=0.01, back_col=K.BACK, border=0.01, flush=True):
        m.add("tail-panel", role, col, mesh)
    hinges = [lib.box((s * (sx / 2 + 0.003), y + 0.016, dz), (0.014, 0.024, 0.03)) for s in (-1, 1) for dz in (-0.08, 0.08)]
    hinges += [lib.box((dx, y + 0.016, -sz / 2 - 0.003), (0.03, 0.024, 0.014)) for dx in (-0.08, 0.08)]
    m.add("hinges", "body", K.DARK, lib.merge(hinges))
    zt = sz / 2
    K.camera(m, (0.03, -0.02, zt), (0, 0, 1), 0.06, 0.08)
    K.patch(m, (-0.09, 0.08, zt), (0, 0, 1), 0.05)
    K.patch(m, (-0.09, -0.09, zt), (0, 0, 1), 0.04, col=K.GOLD, label="x-patch")
    K.tracker(m, (0.09, -0.09, -zt), (0, -0.3, -1), 0.018, 0.04)
    K.patch(m, (-0.08, 0.0, -zt), (0, 0, -1), 0.05)
    K.whip(m, (-sx / 2 + 0.03, -sy / 2 + 0.03, -zt), (-0.3, -0.3, -1), 0.17)
    return m
