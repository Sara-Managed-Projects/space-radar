"""GRUS-1 (Axelspace), the five craft GRUS-1A (2018) and GRUS-1B to 1E (2021): forge #174 (families).

PUBLISHED: 600 x 600 x 800 mm without protrusions, 100 kg, 2.5 m ground resolution, 2.5 m ground resolution (Axelspace's GRUS-1 sheet). The two
apertures are read off the sheet's photograph.
READ OFF PICTURES: see grus.py; GRUS-1's own photograph on its sheet: cells over nearly all of each long face, a short lower field,
the black funnel and two thin whips on the sky end.
OURS (not published): the cell counts, the band's height, the funnel's and the apertures' sizes, the whips' length.
"""
import flib
import grus
from flib import Model

FILE_ID = "grus-1"


def build():
    m = Model("grus-1")
    grus.body(m, 0.6, 0.6, 0.8, band=0.2, upper=(6, 8), lower=(6, 2), funnel_r=0.06, apertures=((-0.13, 0.05, 0.075), (0.1, 0.05, 0.075)), whips=True)
    return grus.finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
