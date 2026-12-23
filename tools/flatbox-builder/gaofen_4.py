"""a Gaofen geostationary imager: Gaofen-4 (GAOFEN-4), the staring imager in geostationary orbit; forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Gao Fen 4, CAST, DFH-4 bus, 5 000 kg, 5.0 m long, 2.5 m across, 30.0 m span, a box and two panels; launched 29 December 2015 into geostationary orbit (Wikipedia, facts only).
NO PICTURE: no open picture of this craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-4"


def build():
    m = Model("gaofen-4")
    cn_smallsat.eo_imager(m, 2.4, 2.3, 3.6, barrel_r=0.7, barrel_len=1.1, wings=4, plen=3.1, pw=2.3, seed=104)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
