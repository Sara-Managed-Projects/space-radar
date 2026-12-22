"""CAS500-1 and CAS500-2 (KARI; KAI built the second): forge #174 (families). Twins with the AEISS-C imager.

REDRAWN 22 Dec 2026 (the owner's licence rule) from KARI's own photographs of the CAS500-1 flight model (Korea Open Government Licence
Type 1, Wikimedia Commons, Category:CAS500; credit: Korea Aerospace Research Institute): see cas500.py for the bus.
READ OFF THE PHOTOGRAPHS: the imager is enclosed: the payload module is the eight-sided box in copper blanket on the Earth end, its end a
deck with the round aperture (dark, in a bright rim; its black flight cover, marked to be removed, is not drawn), two star
trackers in white hoods at its rim and a thin post with a white cap on its top.
PUBLISHED: the AEISS-C imager, 0.5 m panchromatic and 2 m multispectral (KARI; Wikipedia 'CAS500').
OURS (not published): the aperture's 0.34 m radius, the post.
"""
import flib
import cas500
from cas500 import *  # noqa: F401,F403

FILE_ID = "cas500-1"


def aperture(m, ztop, r=0.34, x=0.0, y=0.0):
    """The aperture on the deck: a dark disc 6 mm proud of it (the opening seen from outside), a bright rim round it."""
    c = V(x, y, ztop)
    m.add("aperture-rim", "body", SILVER, torus(c + V(0, 0, 0.02), (0, 0, 1), r + 0.02, 0.022, 32, 6))
    m.add("aperture-collar", "body", SILVER, frustum(c, c + V(0, 0, 0.02), r + 0.02, r + 0.02, 32, caps=False))
    m.add("aperture", "mirror", "#0B0E13", disc(c + V(0, 0, 0.006), (0, 0, 1), r, 32))


def build():
    m = Model("cas500-1")
    cas500.bus(m, 51)
    ztop = cas500.payload_module(m, 61)
    aperture(m, ztop)
    cas500.payload_trackers(m, ztop)
    m.add("post", "body", SILVER, rod((-0.36, -0.3, ztop), (-0.36, -0.3, ztop + 0.22), 0.012, 6))
    m.add("post-cap", "body", WHITE, box((-0.36, -0.3, ztop + 0.24), (0.06, 0.06, 0.04)))
    return cas500.finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
