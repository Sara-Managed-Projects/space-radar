"""a Gaofen optical satellite: Gaofen-1 (GAOFEN-1), the first CHEOS imager; forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Gao Fen 1-01, DFHZ, CAST-2000 bus, 1 060 kg, 1.9 m long, 1.5 m across, 4.0 m span, a box and two panels. Wikipedia ('Gaofen', CC BY-SA 4.0): launched 26 April 2013 on a CZ-2D from Jiuquan; two high-resolution and four wide-field cameras.
NO PICTURE: no open picture of this craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-1"


def build():
    m = Model("gaofen-1")
    cn_smallsat.eo_imager(m, 1.3, 1.2, 1.2, barrel_r=0.2, barrel_len=0.42, wings=2, plen=0.45, pw=0.85, seed=101)
    # the second high-resolution camera beside the first, and the four wide-field cameras fanned across the swath
    cn_smallsat.small_cams(m, 0.6, [(0.0, 0.36)], r=0.17, L=0.4, label='hr-cam-2')
    cn_smallsat.small_cams(m, 0.6, [(-0.5, -0.1), (-0.5, 0.25), (0.5, -0.1), (0.5, 0.25)], r=0.07, L=0.16, tilt=0.25)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
