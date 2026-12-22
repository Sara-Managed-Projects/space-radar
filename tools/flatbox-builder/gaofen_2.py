"""a Gaofen optical satellite: Gaofen-2 (GAOFEN-2), the sub-metre CHEOS imager; forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Gao Fen 2, DFHZ, LS-3000A bus, 2 100 kg, 1.9 m long, 1.5 m across, 4.0 m span, a box and two panels; launched 19 August 2014 (Wikipedia, facts only).
NO PICTURE: no open picture of this craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-2"


def build():
    m = Model("gaofen-2")
    cn_smallsat.eo_imager(m, 1.5, 1.4, 1.2, barrel_r=0.32, barrel_len=0.55, wings=2, plen=0.5, pw=0.9, seed=103)
    cn_smallsat.small_cams(m, 0.6, [(0.0, 0.5)], r=0.2, L=0.45, label='hr-cam-2')
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
