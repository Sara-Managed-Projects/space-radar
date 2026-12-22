"""WEILAI 1R (CelesTrak's name; smallsat batch, 22 Dec 2026): a ~65 kg microsatellite on Spacety's (Changsha Tianyi Space Science and
Technology Research Institute) MN50 bus, launched 20 Dec 2019 as a secondary payload of the Long March 4B that carried CBERS-4A, from Taiyuan
(NORAD 44884, 2019-093F in CelesTrak's names), on the part library of tools/stage-builder/lib.py.

ILLUSTRATIVE FORM, NOT PHOTO-MATCHED. No photograph, render or drawing of the craft was found that may be looked at: Wikipedia and Commons
carry none, and the reports and catalogues found (in-the-sky.org, Spaceflight Now 21 Dec 2019) name it only. So this is an honest form from
published numbers.
NAME (for the label): 'a box-shaped microsatellite with two solar wings'.
Sizes and facts: GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026): 'BDSAGR-1 / Weilai-1R', 65 kg, length 0.5 m, diameter 0.3 m, span 0.5 m,
'Box + 2 pan', owner BDSAGR/XZTIA, maker WEINA (Spacety), bus MN50. (GCAT tags it 2019-093A and gives the F piece to Yuheng: GCAT and CelesTrak
disagree on which object is which; this model fits whatever the app shows as WEILAI 1R.)
WHAT IS OURS (all of the shape): the box at 0.30 x 0.30 x 0.50 m (GCAT's diameter and length), the gold foil and the white radiator, two
single-panel wings 0.28 x 0.46 m standing off the +/-X faces (span 0.92 m: GCAT's 0.5 m span equals its length and cannot hold two wings),
the Earth-facing camera, star tracker, patches and whips, every size and colour.
Metres, the app's axes: Earth face +Z, the long axis Z, wings out of +/-X, cells +Y.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
import cn_kit as K  # noqa: E402

FILE = "weilai-1r"
KIND = "illustrative"
NAME = "a box-shaped microsatellite with two solar wings"

SIZE = (0.30, 0.30, 0.50)


def build():
    m = Model("weilai-1r")
    sx, sy, sz = SIZE
    # gold foil on +/-X and +Y; the -Y face a white radiator in a foil border (one plane)
    m.add("foil", "foil", K.GOLD, lib.box((0, 0, 0), (sx, sy, sz - 0.024), crinkle=0.004, seed=7, div=0.05, faces="xXY"))
    c, u, v, su, sv = K.face_frame((sx, sy, sz - 0.024), "y")
    rw, rh = su * 0.7, sv * 0.75
    m.add("radiator", "body", K.WHITE, lib.grid(c, u, v, rw, rh))
    for (a, b, w, h) in (((su + rw) / 4, 0, (su - rw) / 2, sv), (-(su + rw) / 4, 0, (su - rw) / 2, sv),
                         (0, (sv + rh) / 4, rw, (sv - rh) / 2), (0, -(sv + rh) / 4, rw, (sv - rh) / 2)):
        m.add("foil", "foil", K.GOLD, lib.grid(c + u * a + v * b, u, v, w, h))
    for s in (-1, 1):
        m.add("deck", "body", K.ALU, lib.box((0, 0, s * (sz / 2 - 0.006)), (sx + 0.01, sy + 0.01, 0.012)))
    m.add("rails", "body", K.ALU, lib.merge([lib.box((a * sx / 2, b * sy / 2, 0), (0.014, 0.014, sz - 0.024)) for a in (-1, 1) for b in (-1, 1)]))
    zt = sz / 2
    K.camera(m, (0.03, 0.02, zt), (0, 0, 1), 0.075, 0.1)
    K.patch(m, (-0.1, -0.09, zt), (0, 0, 1), 0.05)
    K.tracker(m, (-0.09, 0.1, zt), (-0.3, 0.3, 1), 0.02, 0.045)
    K.sep_ring(m, -zt, 0.08, h=0.02)
    K.patch(m, (0.1, 0.1, -zt), (0, 0, -1), 0.05)
    K.whip(m, (-sx / 2 + 0.03, -sy / 2 + 0.03, -zt), (-0.3, -0.3, -1), 0.17)
    for s in (-1, 1):
        K.wing(m, s, sx / 2, 0.0, 0.0, 0.28, 0.46, (9, 6), yoke=0.05, thick=0.016, border=0.012, gap=0.004)
    return m
