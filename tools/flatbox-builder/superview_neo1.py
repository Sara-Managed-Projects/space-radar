"""a SuperView optical satellite: China Siwei's SuperView Neo-1 (Siwei Gaojing 1) 01 to 04; forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings (if any) along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Siwei Gaojing 1-01 and 1-02 by DFHZ, 1-03 and 1-04 by SAST, Siwei bus, 540 kg (GCAT's 0.5 m size is a placeholder, so the box is sized ours for 540 kg). Role: 0.5 m class optical imaging (China Siwei and CGWIC news, facts only).
NO PICTURE: no open picture of these craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import Model

FILE_ID = "superview-neo1"


def build():
    m = Model("superview-neo1")
    cn_smallsat.eo_imager(m, 1.2, 1.1, 1.0, barrel_r=0.3, barrel_len=0.6, wings=2, plen=0.6, pw=0.75, seed=41)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
