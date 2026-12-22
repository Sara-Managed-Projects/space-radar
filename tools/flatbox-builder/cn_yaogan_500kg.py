"""ILLUSTRATIVE: a Yaogan satellite of about 500 kg (Yaogan 32 01 group and Yaogan 34), drawn as an illustrative form of the published
mass and size, for no picture of the craft is public.

Metres, the app's axes: +Z the Earth face (Z from 0 at the far face to BZ), the wings along X, the cells to +Y.

THIS DRAWS NO ONE CRAFT. PUBLISHED: GCAT (McDowell, CC BY 4.0; S43642, S43643: maker SECM?; S48340: maker DFHZ): 500 kg, 0.5 m long, 0.5 m
across, 1.0 m span, 'Box + 2 Pan' (GCAT's small-craft size defaults; the 500 kg sets this form's size). Wikipedia (CC BY-SA, Yaogan):
Yaogan 32 and 34 named as electro-optical.
OURS (no picture followed): a 1.0 x 0.9 x 1.1 m box in black blanket with a white radiator on +Y (cn_formkit.leo_box, no edge rails);
on the Earth face one camera barrel with a slanted sun shade; two wings of two 0.8 x 0.8 m panels; a horn, a tracker, whips; every
size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_formkit import leo_box, WHITE, DARK, GREY, BLACKLENS, FOLD
from cn_syparts import whip
import cn_clear  # noqa: E402

FILE_ID = "yaogan-500kg-form"


def build():
    m = Model(FILE_ID)
    BX, BY, BZ = 1.0, 0.9, 1.1
    leo_box(m, BX, BY, BZ, foil=FOIL_BLACK, seed=32, rad=1, panels=2, plen=0.8, pw=0.8, rails=False, ring_r=0.35, cells=(4, 4))
    m.add("barrel", "body", WHITE, frustum((0, -0.05, BZ), (0, -0.05, BZ + 0.35), 0.22, 0.22, 20))
    m.add("lens", "mirror", BLACKLENS, disc((0, -0.05, BZ + 0.2), (0, 0, 1), 0.19, 20))
    m.add("shade", "body", WHITE, frustum((0, -0.05, BZ + 0.35), (0, -0.05, BZ + 0.5), 0.22, 0.24, 20, caps=False))
    tracker(m, (0.35, 0.3, BZ), (0.3, 0.4, 1), up=(1, 0, 0), r=0.04)
    m.add("horn", "body", WHITE, frustum((-0.35, 0.3, BZ), (-0.35, 0.3, BZ + 0.14), 0.03, 0.06, 12, caps=False))
    whip(m, V(0.4, -0.35, 0.0), (0.2, -0.2, -1), 0.4)
    cn_clear.hidden(m)
    return palette(m, FOLD)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
