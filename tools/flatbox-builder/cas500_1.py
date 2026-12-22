"""CAS500-1 and CAS500-2 (KARI; KAI built the second): forge #174 (families). Twins with the AEISS-C imager.

PUBLISHED: see cas500.py; the AEISS-C imager, 0.5 m panchromatic and 2 m multispectral.
READ OFF A PICTURE, LOOKED AT ONLY (KARI's rendition of CAS500-1 as Gunter's Space Page prints it): the imager's black barrel on the
Earth end, held off the box on a ring of struts, its dark mouth and a silver lip; a white sun shade on one side of the mouth.
OURS (not published): the barrel's 0.36 m radius and 0.75 m length, the struts.
"""
import flib
import cas500
from cas500 import *  # noqa: F401,F403

FILE_ID = "cas500-1"


def build():
    m = Model("cas500-1")
    cas500.bus(m, 51)
    z0 = cas500.H / 2 + 0.12
    m.add("barrel", "body", "#1E2126", frustum((0, 0, z0), (0, 0, z0 + 0.75), 0.36, 0.36, 24, caps=False))
    m.add("barrel-base", "body", DARK, disc((0, 0, z0), (0, 0, -1), 0.36, 24))
    m.add("barrel-lip", "body", SILVER, disc((0, 0, z0 + 0.75), (0, 0, 1), 0.36, 24, r_in=0.3))
    m.add("mouth", "mirror", "#0E1116", disc((0, 0, z0 + 0.7), (0, 0, 1), 0.3, 24))
    m.add("struts", "body", "#B9A060", merge([rod((0.42 * math.cos(a), 0.42 * math.sin(a), cas500.H / 2 + 0.02), (0.34 * math.cos(a + 0.5), 0.34 * math.sin(a + 0.5), z0 + 0.05), 0.012, 4)
                                            for a in [i * math.pi / 3 for i in range(6)]]))
    m.add("shade", "body", WHITE, box((0.4, 0, z0 + 0.6), (0.03, 0.4, 0.3), faces="xXyYzZ"))
    return cas500.finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
