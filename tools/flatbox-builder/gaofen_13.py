"""a Gaofen geostationary imager: the two Gaofen-13 geostationary imagers (GAOFEN-13 01 and 02); forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Gao Fen 13 and 13-02, CAST, bus given as 'DFH-4?', 4 600 kg, 5.0 m long, 2.5 m across, 30.0 m span, a box and two panels.
NO PICTURE: no open picture of this craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-13"


def build():
    m = Model("gaofen-13")
    cn_smallsat.eo_imager(m, 2.4, 2.3, 3.6, barrel_r=0.75, barrel_len=1.2, wings=4, plen=3.1, pw=2.3, foil=FOIL_SILVER, seed=113)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
