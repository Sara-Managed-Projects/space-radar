"""ILLUSTRATIVE: a JB-5 radar satellite (Yaogan 1, 3 and 10, SAST), drawn as an illustrative form of the published maker, mass, size and
role, for no picture of the craft is public.

Metres, the app's axes: +Z the Earth face (Z from 0 at the far face to BZ), the wings along X, the cells to +Y.

THIS DRAWS NO ONE CRAFT. PUBLISHED: GCAT (McDowell, CC BY 4.0; S32289: 2,700 kg, 2.0 m, 8.0 m span; S36834: 1,040 kg): maker SAST, bus 'JB-5',
'Box + 2 Pan'. Wikipedia (CC BY-SA, Yaogan): synthetic-aperture radar, 2,700 kg, SAST built the craft and the CAS Institute of
Electronics the radar.
OURS (no picture followed): a 2.0 x 1.8 x 2.4 m box in gold blanket with a white radiator on -Y (cn_formkit.leo_box); a long flat radar
antenna, 6.0 x 1.4 m, deployed along the +Y side on two arms and turned 30 degrees down toward the Earth (a side-looking radar's
place); two wings of three 1.1 x 1.4 m panels to GCAT's 8.0 m; a data horn and trackers; every size and place.
"""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_formkit import leo_box, sar_plate, WHITE, DARK, GREY, FOLD
import cn_clear  # noqa: E402

FILE_ID = "yaogan-jb5-form"


def build():
    m = Model(FILE_ID)
    BX, BY, BZ = 2.0, 1.8, 2.4
    leo_box(m, BX, BY, BZ, foil=FOIL_GOLD, seed=55, rad=-1, panels=3, plen=1.1, pw=1.4, yoke=0.3, ring_r=0.6, cells=(4, 6))
    t = math.radians(30)
    n = V(0, math.sin(t), math.cos(t))
    c = V(0, BY / 2 + 0.75, BZ * 0.75)
    sar_plate(m, c, 6.0, 1.4, n=n, u=(1, 0, 0), tiles=(12, 3))
    m.add("sar-arm", "body", GREY, merge([rod(V(x, BY / 2, BZ * 0.65), c - n * 0.06 + V(0, -0.3, 0) + V(x * 0.5, 0, 0) - V(x * 0.5, 0, 0), 0.05, 8) for x in (-0.7, 0.7)]))
    blanket(m, "deck", V(0, 0, BZ + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_GOLD, seed=57, cut=0.2, crinkle=0.01, panels=(2, 2))
    tracker(m, (0.7, -0.6, BZ), (0.3, -0.5, 1), up=(1, 0, 0), r=0.05)
    m.add("xband-horn", "body", WHITE, frustum(V(-0.7, -0.6, BZ), V(-0.7, -0.6, BZ + 0.18), 0.035, 0.08, 12, caps=False))
    cn_clear.hidden(m)
    return palette(m, FOLD)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
