"""a Gaofen-3 radar satellite: GAOFEN-3, -3 02 and -3 03, CNSA's C-band radar satellites; forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Gao Fen 3 and 3-02, -03, CAST, CS-L3000B bus, 2 779 kg, 2.0 m long, 2.0 m across, 8.0 m span, a box and three panels. Role: C-band polarimetric radar (WMO OSCAR, facts only).
NO PICTURE: no open picture of this craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-3"


def build():
    m = Model("gaofen-3")
    cn_smallsat.sar_smallsat(m, 1.8, 1.7, 1.6, ant=(5.6, 1.2), wings=2, plen=0.95, pw=1.1, seed=133, transmit=True)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
