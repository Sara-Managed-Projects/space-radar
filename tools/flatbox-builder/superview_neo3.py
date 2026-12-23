"""a SuperView optical satellite: China Siwei's SuperView Neo-3 (Siwei Gaojing 3) 01 and 02; forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings (if any) along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Siwei Gaojing 3-01 and 3-02, SAST, Siwei bus, 600 and 1 000 kg (GCAT's 0.5 m size is a placeholder, so the box is sized ours).
NO PICTURE: no open picture of these craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import Model, FOIL_SILVER  # noqa: F401

FILE_ID = "superview-neo3"


def build():
    m = Model("superview-neo3")
    cn_smallsat.eo_imager(m, 1.25, 1.2, 1.1, barrel_r=0.33, barrel_len=0.66, wings=2, plen=0.62, pw=0.8, foil=FOIL_SILVER, seed=43)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
