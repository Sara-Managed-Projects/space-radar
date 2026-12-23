"""a SuperView radar satellite: China Siwei's SuperView Neo-2 (Siwei Gaojing 2) 01 to 06; forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings (if any) along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Siwei Gaojing 2-01 to 2-06, DFHZ, Siwei bus, 600 kg (GCAT's 0.5 m size is a placeholder, so the box and antenna are sized ours). Role: X-band radar imaging (China Siwei and CGWIC news, facts only).
NO PICTURE: no open picture of these craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import Model

FILE_ID = "superview-neo2"


def build():
    m = Model("superview-neo2")
    cn_smallsat.sar_smallsat(m, 1.2, 0.8, 0.8, ant=(2.1, 0.9), wings=2, plen=0.6, pw=0.7, seed=42, transmit=True)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
