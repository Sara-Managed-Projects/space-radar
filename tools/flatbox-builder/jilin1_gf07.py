"""Jilin-1 Gaofen-07 (CGSTL, 2026; GF07A, B and C, eight craft): an ILLUSTRATIVE FORM (forge #174, families).
No picture of them from a source this project may use was found, so the route says made 'form' and generic, and the card says so.

PUBLISHED: GCAT (J. McDowell, satcat.tsv of 2026-12-20, CC BY 4.0): Jilin-1 GF07A/B/C, CGSTL, bus JL-1GF07, 50 kg, 1.5 m long,
1.0 m across, span 1.5 m (so no wing past the body).
OURS (no picture): a box at the published size with body-mounted panels of cells on two faces (jilin.form_kit: blanket, rails, trackers,
harness, antennas) and the camera's barrel on the Earth face, every part's size
and place.
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-gf07"
SX, SY, SZ = 1.0, 1.0, 1.5      # +Z to the Earth


def build():
    m = Model("jilin1-gf07")
    jilin.form_kit(m, SX, SY, SZ, 0.3, 0.34, (5, 8), seed=47, cut=0.24)
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
