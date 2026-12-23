"""ILLUSTRATIVE: a Yaogan-29-class radar satellite (Yaogan 29 and 33, SAST), drawn as an illustrative form of the published maker, mass,
size and role, for no picture of the craft is public.

Metres, the app's axes: +Z the Earth face (Z from 0 at the far face to BZ), the wings along X, the cells to +Y.

THIS DRAWS NO ONE CRAFT. PUBLISHED: GCAT (McDowell, CC BY 4.0; S41038, S47302, S53698): maker SAST, bus 'JB-9', 1,040 kg, 1.5 m long, 1.5 m
across, 5.0 m over the wings, 'Box + 2 Pan'. Wikipedia (CC BY-SA, Yaogan): synthetic-aperture radar, the apparent successor of JB-5.
OURS (no picture followed): a 1.4 x 1.3 x 1.2 m box in silver blanket with a white radiator on +Y (cn_formkit.leo_box); a radar's flat
antenna, 3.4 x 1.1 m in tiles, fixed under the Earth face along X and tilted 20 degrees to one side as a side-looking radar's is; two
wings of two 1.0 x 0.9 m panels set high on the box; a data horn, trackers; every size and place.
"""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_formkit import leo_box, sar_plate, WHITE, DARK, GREY, FOLD
import cn_clear  # noqa: E402

FILE_ID = "yaogan-29-form"


def build():
    m = Model(FILE_ID)
    BX, BY, BZ = 1.4, 1.3, 1.2
    leo_box(m, BX, BY, BZ, foil=FOIL_SILVER, seed=29, rad=1, panels=2, plen=1.0, pw=0.9, wing_z=BZ * 0.35)
    t = math.radians(20)
    n = V(0, -math.sin(t), math.cos(t))
    c = V(0, -0.1, BZ + 0.22)
    sar_plate(m, c, 3.4, 1.1, n=n, u=(1, 0, 0), tiles=(10, 3))
    m.add("sar-mount", "body", GREY, merge([rod(V(x, -0.1, BZ), c - n * 0.06 + V(x * 0.3, 0, 0), 0.03, 6) for x in (-0.45, 0.45)]))
    tracker(m, (0.5, 0.5, BZ), (0.3, 0.5, 1), up=(1, 0, 0), r=0.045)
    m.add("xband-horn", "body", WHITE, frustum(V(-0.55, 0.5, BZ), V(-0.55, 0.5, BZ + 0.16), 0.03, 0.07, 12, caps=False))
    cn_clear.hidden(m)
    return palette(m, FOLD)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
