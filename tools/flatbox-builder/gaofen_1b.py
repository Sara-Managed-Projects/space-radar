"""a Gaofen optical satellite: Gaofen-1 02, 03 and 04 (GAOFEN-1 02 to 04); forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Gao Fen 1-02 to 1-04, DFHZ, CAST-2000 bus, 805 kg, 1.9 m long, 1.5 m across, 4.0 m span, a box and two panels; launched together on 31 March 2018.
NO PICTURE: no open picture of this craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-1b"


def build():
    m = Model("gaofen-1b")
    cn_smallsat.eo_imager(m, 1.3, 1.2, 1.1, barrel_r=0.2, barrel_len=0.4, wings=2, plen=0.5, pw=0.8, seed=102)
    cn_smallsat.small_cams(m, 0.55, [(0.0, 0.36)], r=0.16, L=0.38, label='hr-cam-2')
    cn_smallsat.small_cams(m, 0.55, [(-0.5, 0.0), (0.5, 0.0)], r=0.08, L=0.18, tilt=0.25)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
