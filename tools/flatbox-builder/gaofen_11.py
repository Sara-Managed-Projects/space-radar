"""a Gaofen optical satellite: the five Gaofen-11 high-resolution imagers (GAOFEN-11 01 to 05); forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Gao Fen 11-01 to 11-05, CAST (11-03 on with YWZB), JB-16 bus (11-01 'YW-5?'), 3 000 kg, 2.0 m long, 2.0 m across, 8.0 m span, a box and two panels.
NO PICTURE: no open picture of this craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-11"


def build():
    m = Model("gaofen-11")
    cn_smallsat.eo_imager(m, 1.8, 1.8, 1.3, barrel_r=0.6, barrel_len=0.7, wings=3, plen=0.95, pw=1.15, foil=FOIL_SILVER, seed=111)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
