"""a Gaofen optical satellite: the five Gaofen-9 sub-metre imagers (GAOFEN-9 01 to 05); forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Gao Fen 9 and 9-02 to 9-05, DFHZ, CAST-3000 bus, 1 700 kg, 1.9 m long, 1.5 m across, 4.0 m span, a box and two panels.
NO PICTURE: no open picture of this craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-9"


def build():
    m = Model("gaofen-9")
    cn_smallsat.eo_imager(m, 1.5, 1.4, 1.2, barrel_r=0.4, barrel_len=0.6, wings=2, plen=0.5, pw=0.9, foil=FOIL_SILVER, seed=109)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
