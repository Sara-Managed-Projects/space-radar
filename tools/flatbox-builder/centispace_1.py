"""a CentiSpace navigation satellite: CentiSpace-1 S1, S3 to S6, the test satellites (GCAT: Xiangrikui 1 and Weili Kongjian 1-S3 to S6; IMICAS, WN100 bus, 97 kg); forge #174 (families), REDRAWN 22 Dec 2026.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): 1.0 m long, 0.5 m across, 2.0 m span, a box and two panels. Role: Future
Navigation's low-orbit GNSS augmentation (UNOOSA ICG papers; Sensors 23(12) 5704, CC BY 4.0, facts only).
NO PICTURE: see centispace.py; our own illustrative form of that envelope.
"""
import flib
import centispace
from flib import Model

FILE_ID = "centispace-1"


def build():
    return centispace.build(Model("centispace-1"), seed=11)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
