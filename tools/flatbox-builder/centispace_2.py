"""CentiSpace production satellites (Future Navigation's constellation for GNSS augmentation): CENTISPACE-1 S7 to S16 of January
2025, CENTISPACE-2 S1 to S10 of March 2026 and the eight of June 2026 (CENTISPACE-1 GROUP 05): forge #174 (families).

PUBLISHED (Gunter's Space Page, 'CentiSpace 01, 02, 05', read 2026-12-21): a low-orbit navigation constellation for GNSS
augmentation following the CentiSpace-1 test satellites, a laser communication link, two deployable solar arrays; no mass given.
READ OFF A PICTURE: see centispace.py; the production rendition: a squat gold box at the root of two long wings of three panels each,
a round pale head on the sky end.
OURS (not published): the 0.6 x 0.5 x 0.66 m box, the panels' 0.92 x 0.56 m, the laser terminal's shape, every antenna's size.
"""
import flib
import centispace
from flib import Model

FILE_ID = "centispace-2"


def build():
    return centispace.build(Model("centispace-2"), 0.6, 0.5, 0.66, plen=0.92, pw=0.56, nwing=3, cells=(6, 11), laser=True)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
