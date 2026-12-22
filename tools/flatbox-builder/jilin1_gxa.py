"""Jilin-1 Optical-A (Jilin-1 Guangxue A xing, CGSTL, 2015), the first Jilin-1 satellite: an ILLUSTRATIVE FORM (forge #174, families).
No picture of it from a source this project may use was found, so the route says made 'form' and generic, and the card says so.

PUBLISHED: GCAT (J. McDowell, satcat.tsv of 2026-12-20, CC BY 4.0): CGSTL, bus JL-1, 420 kg, 2.0 m long, 1.5 m across, span 2.0 m
(so no wing past the body); Wikipedia (Jilin-1, read 2026-12-22): launched 7 October 2015, 0.72 m panchromatic.
OURS (no picture): a box at the published size with body-mounted panels of cells on two faces (jilin.form_kit: blanket, rails, trackers,
harness, antennas), the telescope's barrel on the Earth face, every part's size
and place.
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-gxa"
SX, SY, SZ = 1.5, 1.5, 2.0      # +Z to the Earth: the long axis carries the telescope


def build():
    m = Model("jilin1-gxa")
    jilin.form_kit(m, SX, SY, SZ, 0.42, 0.5, (7, 10), seed=41)
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
