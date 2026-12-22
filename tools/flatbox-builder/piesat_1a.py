"""a PIESAT radar satellite: the master of each PIESAT group (GCAT: Zhongyuan-1, Zhongyuan-2, Hongtu 2-09; YINHE, Piesat bus, 320 kg); forge #174 (families), REDRAWN 22 Dec 2026.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): 1.0 m long, 1.0 m across, 4.0 m span, a box and two panels. Role: an
X-band interferometric radar formation of one master and three companions (news reports, facts only).
NO PICTURE: see piesat.py; our own illustrative form of that envelope.
"""
import flib
import piesat
from flib import Model

FILE_ID = "piesat-1a"


def build():
    return piesat.build(Model("piesat-1a"), True, seed=21)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
