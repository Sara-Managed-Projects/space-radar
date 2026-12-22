"""ILLUSTRATIVE: a JB-9 optical satellite (Yaogan 8, 15 and 19, SAST), drawn as an illustrative form of the published maker, mass, size
and role, for no picture of the craft is public.

Metres, the app's axes: +Z the Earth face (Z from 0 at the far face to BZ), the wings along X, the cells to +Y.

THIS DRAWS NO ONE CRAFT. PUBLISHED: GCAT (McDowell, CC BY 4.0; S36121, S38354, S39410): maker SAST, bus 'JB-9', 1,040 kg, 1.5 m long,
1.5 m across, 5.0 m over the wings, 'Box + 2 Pan'. Wikipedia (CC BY-SA, Yaogan): electro-optical imaging, likely wide-area survey; the
optics by CIOMP.
OURS (no picture followed): a 1.3 x 1.2 x 1.4 m box in gold blanket with a white radiator on -Y (cn_formkit.leo_box); on the Earth face a
wide-field camera of two barrels under one sunshade ring; trackers, a data horn, a GNSS patch; two wings of two 0.9 x 1.0 m panels to
GCAT's 5.0 m; every size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_formkit import leo_box, WHITE, DARK, GREY, BLACKLENS, FOLD
import cn_clear  # noqa: E402

FILE_ID = "yaogan-jb9-form"


def build():
    m = Model(FILE_ID)
    BX, BY, BZ = 1.3, 1.2, 1.4
    leo_box(m, BX, BY, BZ, foil=FOIL_GOLD, seed=91, rad=-1, panels=2, plen=0.9, pw=1.0)
    blanket(m, "deck", V(0, 0, BZ + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_GOLD, seed=93, cut=0.2, crinkle=0.01, panels=(2, 2))
    m.add("shade-ring", "body", WHITE, frustum((0, 0.1, BZ + 0.02), (0, 0.1, BZ + 0.36), 0.5, 0.52, 24, caps=False))
    for dx in (-0.2, 0.2):
        m.add("barrel", "body", DARK, frustum((dx, 0.1, BZ + 0.02), (dx, 0.1, BZ + 0.28), 0.17, 0.17, 18))
        m.add("lens", "mirror", BLACKLENS, disc((dx, 0.1, BZ + 0.29), (0, 0, 1), 0.14, 18))
    tracker(m, (0.5, -0.45, BZ), (0.3, -0.5, 1), up=(1, 0, 0), r=0.045)
    tracker(m, (-0.5, -0.45, BZ), (-0.3, -0.5, 1), up=(1, 0, 0), r=0.045)
    m.add("xband-horn", "body", WHITE, frustum(V(0.5, 0.48, BZ), V(0.5, 0.48, BZ + 0.16), 0.03, 0.07, 12, caps=False))
    m.add("gps-patch", "body", WHITE, frustum((-0.5, 0.48, BZ), (-0.5, 0.48, BZ + 0.04), 0.06, 0.05, 10))
    cn_clear.hidden(m)
    return palette(m, FOLD)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
