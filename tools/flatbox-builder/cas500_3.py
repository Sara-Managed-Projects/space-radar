"""CAS500-3 (KARI; its payload a pair of small imagers and science instruments): forge #174 (families).

PUBLISHED: see cas500.py; the same standard bus as CAS500-1 and -2, a payload of its own.
READ OFF A PICTURE, LOOKED AT ONLY (KARI's rendition of CAS500-3 as Gunter's Space Page prints it; not free, in no file): no long barrel;
a black payload box on the Earth end with its aperture(s) and small fittings, the bus and its four white-backed panels as on CAS500-1.
OURS (not published): the payload box's size (0.52, 0.4, 0.34) m and its aperture(s).
"""
import flib
import cas500
from cas500 import *  # noqa: F401,F403

FILE_ID = "cas500-3"


def build():
    m = Model("cas500-3")
    cas500.bus(m, 53)
    sx, sy, sz = (0.52, 0.4, 0.34)
    z0 = cas500.H / 2 + 0.03 + sz / 2
    m.add("payload", "body", "#1E2126", box((0.1, 0, z0), (sx, sy, sz)))
    for x, y in ((-0.12, 0.1), (0.12, 0.1)):
        c = V(0.1 + x, y - 0.06, z0 + sz / 2)
        m.add("lens-barrel", "body", "#3A3F48", frustum(c, c + V(0, 0, 0.08), 0.07, 0.07, 18, caps=False))
        m.add("lens", "mirror", "#0E1116", disc(c + V(0, 0, 0.05), (0, 0, 1), 0.07 * 0.85, 18))
        m.add("lens-lip", "body", SILVER, disc(c + V(0, 0, 0.08), (0, 0, 1), 0.07, 18, r_in=0.07 * 0.85))
    m.add("payload-feet", "body", SILVER, merge([box((0.1 + px * (sx / 2 - 0.05), py * (sy / 2 - 0.05), cas500.H / 2 + 0.025), (0.06, 0.06, 0.05))
                                                  for px in (-1, 1) for py in (-1, 1)]))
    return cas500.finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
