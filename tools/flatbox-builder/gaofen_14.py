"""a Gaofen optical satellite: the two Gaofen-14 stereo-mapping satellites (GAOFEN-14 01 and 02); forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Gao Fen 14 and 14-02, CAST, GF-14 bus, 6 500 kg, 6.0 m long, 2.5 m across, 15.0 m span, a box and two panels. Role: stereo mapping (Wikipedia, facts only).
NO PICTURE: no open picture of this craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-14"


def build():
    m = Model("gaofen-14")
    cn_smallsat.eo_imager(m, 2.4, 2.3, 4.2, barrel_r=0.75, barrel_len=1.2, wings=3, plen=1.5, pw=1.9, seed=114)
    cn_smallsat.small_cams(m, 2.1, [(0.0, 0.85)], r=0.3, L=0.7, label='stereo-cam')
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
