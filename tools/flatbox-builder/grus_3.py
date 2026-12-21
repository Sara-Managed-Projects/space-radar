"""GRUS-3 (Axelspace), GRUS-3α (2025) and the seven GRUS-3 of 2026: forge #174 (families).

PUBLISHED: W 960 x D 780 x H 1 260 mm, about 150 kg (Axelspace's GRUS-3 and GRUS-3α sheets, the same numbers); a deployable de-orbit
sail (eoPortal), stowed and not drawn.
READ OFF PICTURES: see grus.py; the GRUS-3 sheets' photograph and Axelspace's clean-room photograph: a taller box, an upper field of
cells and a lower one below an aluminium band, the black funnel on the sky end; Axelspace's rendition with the sail shows one big
dark aperture on the Earth end.
OURS (not published): the cell counts, the band's height, the funnel's and the aperture's sizes.
"""
import flib
import grus
from flib import Model

FILE_ID = "grus-3"


def build():
    m = Model("grus-3")
    grus.body(m, 0.96, 0.78, 1.26, band=0.38, upper=(8, 10), lower=(8, 3), funnel_r=0.085, apertures=((0.0, 0.0, 0.17),))
    return grus.finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
