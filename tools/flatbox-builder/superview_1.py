"""a SuperView optical satellite: SuperView-1 (GaoJing-1) 03, China Siwei's 0.5 m imager; forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings (if any) along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): GaoJing yi hao 01 to 04 xing, maker DFHZ, CAST3000B bus, 600 kg, 2.0 m long, 1.5 m across, 4.0 m span, a box and two panels.
NO PICTURE: no open picture of these craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import Model

FILE_ID = "superview-1"


def build():
    m = Model("superview-1")
    cn_smallsat.eo_imager(m, 1.4, 1.3, 1.2, barrel_r=0.34, barrel_len=0.62, wings=2, plen=0.5, pw=0.85, seed=31)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
