"""a Gaofen optical satellite: Gaofen Duomo (GAOFEN DUOMO, GFDM); forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Gao Fen Duomo Weixing, CAST, bus given as 'YW-5?', 2 400 kg, 2.0 m long, 2.0 m across, 8.0 m span, a box and two panels.
NO PICTURE: no open picture of this craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-dm"


def build():
    m = Model("gaofen-dm")
    cn_smallsat.eo_imager(m, 1.8, 1.7, 1.4, barrel_r=0.45, barrel_len=0.6, wings=2, plen=1.4, pw=1.1, seed=113)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
