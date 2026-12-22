"""SHUNTIAN (CelesTrak's name; smallsat batch, 22 Dec 2026): a ~40 kg microsatellite of the StarLight-B line built by ASES (Shanghai ASES
Spaceflight Technology, SAST) for the National University of Defense Technology and Deyang, launched 20 Dec 2019 as a secondary payload of the
Long March 4B that carried CBERS-4A, from Taiyuan (NORAD 44886, 2019-093H in CelesTrak's names), on the part library of
tools/stage-builder/lib.py.

ILLUSTRATIVE FORM, NOT PHOTO-MATCHED. No photograph, render or drawing of the craft was found that may be looked at: Wikipedia and Commons
carry none and the reports found (Spaceflight Now, 21 Dec 2019) name it only. So this is an honest form from published numbers.
NAME (for the label): 'a box-shaped microsatellite with body-mounted cells'.
Sizes and facts: GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026): 'Shuntian / ASES-007', 40 kg, length 0.5 m, diameter 0.3 m, span 0.5 m,
'Box', owner DEYA/NUDTC, maker ASES, bus StarLightB. (GCAT tags it 2019-093D and gives the H piece to Yizheng 1 / Tianyan 01: GCAT and CelesTrak
disagree on which object is which; this model fits whatever the app shows as SHUNTIAN.)
WHAT IS OURS (all of the shape): the box at 0.30 x 0.30 x 0.50 m (GCAT's diameter and length, the long axis toward the Earth), no wings
(GCAT's 'Box' and its span equal to the length), body-mounted cells on all four long faces, an Earth-facing camera barrel, a star tracker,
patches and whips, every size and colour.
Metres, the app's axes: Earth face +Z, the long axis Z, cells on +/-X and +/-Y.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
import cn_kit as K  # noqa: E402

FILE = "shuntian"
KIND = "illustrative"
NAME = "a box-shaped microsatellite with body-mounted cells"

SIZE = (0.30, 0.30, 0.50)


def build():
    m = Model("shuntian")
    sx, sy, sz = SIZE
    for key in "xXyY":
        K.cells_on(m, SIZE, key, 0.05, 0.02)
    K.plain_faces(m, SIZE, "zZ", K.ALU)
    K.rails(m, SIZE, 0.012)
    zt = sz / 2
    K.camera(m, (0.04, 0.0, zt), (0, 0, 1), 0.07, 0.09, body_col=K.DARK)
    K.patch(m, (-0.09, 0.08, zt), (0, 0, 1), 0.06)
    K.patch(m, (-0.09, -0.08, zt), (0, 0, 1), 0.05, col=K.GOLD, label="x-patch")
    K.tracker(m, (-0.10, 0.10, -zt), (0, 0.3, -1), 0.02, 0.045)
    K.sep_ring(m, -zt, 0.07, h=0.02)
    K.patch(m, (0.10, -0.08, -zt), (0, 0, -1), 0.05)
    for s in (-1, 1):
        K.whip(m, (s * (sx / 2 - 0.03), s * (sy / 2 - 0.03), -zt), (s * 0.3, s * 0.3, -1), 0.17)
    return m
