"""a PIESAT radar satellite: the three companions of each PIESAT group (GCAT: Hebi-1 to 3, Hebi-4 to 6, Hongtu 2-10 to 12; YINHE, Piesat bus, 270 kg); forge #174 (families), REDRAWN 22 Dec 2026.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): 1.0 m long, 1.0 m across, 4.0 m span, a box and two panels. Role: an
X-band interferometric radar formation of one master and three companions (news reports, facts only).
NO PICTURE: see piesat.py; our own illustrative form of that envelope.
"""
import flib
import piesat
from flib import Model

FILE_ID = "piesat-1b"


def build():
    return piesat.build(Model("piesat-1b"), False, seed=22)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
