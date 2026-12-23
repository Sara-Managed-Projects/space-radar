"""ILLUSTRATIVE: a CX-5 satellite (the Yaogan 30 triplets, Chuangxin-5 in GCAT), drawn as an illustrative form of the published maker,
mass and size, for no picture of the craft is public.

Metres, the app's axes: +Z the Earth face (Z from 0 at the far face to BZ), the wings along X, the cells to +Y.

THIS DRAWS NO ONE CRAFT. PUBLISHED: GCAT (McDowell, CC BY 4.0; S42945 and on): maker SECM (the CAS microsatellite centre), 500 kg, 0.5 m long,
0.5 m across, 1.0 m span (GCAT's small-craft size defaults), 'Box + 2 Pan'; launched three at a time. Wikipedia (CC BY-SA, Yaogan): a
signals-intelligence role is speculated.
OURS (no picture followed): a 0.9 x 0.9 x 1.0 m box in silver blanket with a white radiator on -Y (cn_formkit.leo_box); on the Earth face
a flat array of patches and four short whips, nothing for any reported role; two wings of two 0.75 x 0.7 m panels; every size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_formkit import leo_box, WHITE, DARK, GREY, FOLD
from cn_syparts import whip
import cn_clear  # noqa: E402

FILE_ID = "yaogan-cx5-form"


def build():
    m = Model(FILE_ID)
    BX, BY, BZ = 0.9, 0.9, 1.0
    leo_box(m, BX, BY, BZ, foil=FOIL_SILVER, seed=30, rad=-1, panels=2, plen=0.75, pw=0.7, ring_r=0.32, cells=(4, 4))
    m.add("array-plate", "body", "#D7DADD", box((0, 0.05, BZ + 0.02), (0.7, 0.6, 0.03)))
    m.add("array-patch", "body", GREY, merge([box(V(-0.24 + 0.16 * i, -0.17 + 0.15 * j, BZ + 0.037), (0.1, 0.1, 0.004)) for i in range(4) for j in range(4)]))
    for sx in (-1, 1):
        for sy in (-1, 1):
            whip(m, V(sx * 0.4, sy * 0.4, BZ), (sx * 0.3, sy * 0.3, 1), 0.45)
    cn_clear.hidden(m)
    return palette(m, FOLD)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
