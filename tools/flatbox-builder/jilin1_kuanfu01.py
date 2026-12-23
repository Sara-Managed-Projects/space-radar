"""a Jilin-1 wide-swath imager: Chang Guang's Jilin-1 Kuanfu-01, -01B and -01C; forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings (if any) along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Jilin-1 Kuanfu-1, Neimenggu 1 and Kuanfu-01C, maker HARB/CIOMP or HARB/CGSTL, JL-1 bus, 1 250 kg, 2.0 m long, 1.0 m across, 2.0 m span, a box with no deployed panels.
NO PICTURE: no open picture of these craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import Model

FILE_ID = "jilin1-kuanfu01"


def build():
    m = Model("jilin1-kuanfu01")
    cn_smallsat.eo_imager(m, 1.0, 1.0, 1.4, barrel_r=0.34, barrel_len=0.42, wings=0, seed=51, body_cells_faces=True)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
