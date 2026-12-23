"""ILLUSTRATIVE: a Tianhui-2 radar satellite (the 01 pair of 2019 and the 02 pair of 2021, SAST), drawn as an illustrative form of the
published maker, mass, size and role, for no picture of the craft is public.

Metres, the app's axes: +Z the Earth face (Z from 0 at the far face to BZ), the wings along X, the cells to +Y.

THIS DRAWS NO ONE CRAFT. PUBLISHED: GCAT (McDowell, CC BY 4.0; S44207, S44209, S49071 and its pair): maker SAST, bus 'CAST-2000?', 1,000 kg,
'Box + 2 Pan' (its 1.0 m and 3.0 m span are small-craft defaults). Zhang et al., Remote Sensing 13(24):5002 (2021, CC BY 4.0): the TH-2A
and TH-2B pair flies in close formation in a 527 km sun-synchronous orbit for interferometric radar, each with a GPS/BDS receiver; its
Fig. 1, a schematic (CC BY 4.0, credited), draws each as a pale box with one straight wing a side -- too small to give more.
OURS: a 1.3 x 1.2 x 1.3 m box in white paint and silver blanket (cn_formkit.leo_box); a 3.0 x 0.9 m radar plate under the Earth face,
tilted 15 degrees to the side; the formation-link horns on +-Y; two wings of three 0.9 x 1.0 m panels; every size and place.
"""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_formkit import leo_box, sar_plate, WHITE, DARK, GREY, FOLD
import cn_clear  # noqa: E402

FILE_ID = "tianhui-2-form"


def build():
    m = Model(FILE_ID)
    BX, BY, BZ = 1.3, 1.2, 1.3
    leo_box(m, BX, BY, BZ, foil=FOIL_SILVER, seed=22, rad=1, panels=3, plen=0.9, pw=1.0, ring_r=0.42)
    t = math.radians(15)
    n = V(0, -math.sin(t), math.cos(t))
    c = V(0, -0.05, BZ + 0.16)
    sar_plate(m, c, 3.0, 0.9, n=n, u=(1, 0, 0), tiles=(10, 2), col="#E2E4E2")
    m.add("sar-mount", "body", GREY, merge([rod(V(x, -0.05, BZ), c - n * 0.06 + V(x * 0.3, 0, 0), 0.025, 6) for x in (-0.4, 0.4)]))
    for sy in (-1, 1):
        m.add("link-horn", "body", WHITE, frustum(V(0.35, sy * BY / 2, BZ * 0.8), V(0.35, sy * (BY / 2 + 0.16), BZ * 0.8), 0.03, 0.07, 12, caps=False))
    m.add("gnss", "body", WHITE, frustum((-0.4, 0.4, 0.0), (-0.4, 0.4, -0.04), 0.06, 0.05, 10))
    cn_clear.hidden(m)
    return palette(m, FOLD)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
