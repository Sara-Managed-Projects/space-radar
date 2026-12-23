"""ILLUSTRATIVE: a Phoenix-Eye-2 optical satellite (the CAST JB-10 and JB-11 craft: Yaogan 12, 14, 21), drawn as an illustrative form of the
published maker, mass, size and role, for no picture of the craft is public.

Metres, the app's axes: +Z the Earth face (Z from 0 at the far face to BZ), the wings along X, the cells to +Y.

THIS DRAWS NO ONE CRAFT. PUBLISHED: GCAT (McDowell, CC BY 4.0; S37875, S38257, S40143): maker CAST, bus 'JB-10' / 'JB-11', 2,700-3,000 kg,
2.0 m long, 2.0 m across, 8.0 m over the wings, 'Box + 2 Pan'. Wikipedia (CC BY-SA, Yaogan): electro-optical imaging; the optics by
the Xi'an Institute of Optics and Precision Mechanics.
OURS (no picture followed): a 1.9 x 1.8 x 2.2 m box in gold blanket with a white radiator on +Y (cn_formkit.leo_box); a large telescope's
barrel standing 1.2 m out of the Earth face in white blanket with a dark baffle mouth; two wings of three 1.0 x 1.3 m panels to GCAT's
8.0 m; trackers, a data dish on a short mast; every size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_formkit import leo_box, WHITE, DARK, GREY, BLACKLENS, FOLD
from clib import dish
import cn_clear  # noqa: E402

FILE_ID = "yaogan-phoenix-eye-2-form"


def build():
    m = Model(FILE_ID)
    BX, BY, BZ = 1.9, 1.8, 2.2
    leo_box(m, BX, BY, BZ, foil=FOIL_GOLD, seed=12, rad=1, panels=3, plen=1.0, pw=1.3, yoke=0.3, ring_r=0.6, cells=(4, 6))
    c = V(0, -0.1, BZ)
    m.add("telescope", "body", "#DADDE0", frustum(c, c + V(0, 0, 1.2), 0.62, 0.62, 28))
    m.add("telescope-band", "body", GREY, merge([torus(c + V(0, 0, z), (0, 0, 1), 0.625, 0.015, 28, 4) for z in (0.4, 0.8)]))
    m.add("baffle", "body", BLACKLENS, frustum(c + V(0, 0, 1.2), c + V(0, 0, 1.45), 0.6, 0.64, 28, caps=False))
    m.add("mouth", "mirror", "#1A2230", disc(c + V(0, 0, 1.15), (0, 0, 1), 0.56, 28))
    tracker(m, (0.7, 0.65, BZ), (0.3, 0.5, 1), up=(1, 0, 0), r=0.05)
    tracker(m, (-0.7, 0.65, BZ), (-0.3, 0.5, 1), up=(1, 0, 0), r=0.05)
    m.add("mast", "body", GREY, rod((0.7, -0.7, BZ), (0.7, -0.7, BZ + 0.4), 0.03, 6))
    m.add("dish", "body", WHITE, dish(V(0.7, -0.7, BZ + 0.4), (0.3, -0.3, 1), 0.2, 0.06, seg=16))
    cn_clear.hidden(m)
    return palette(m, FOLD)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
