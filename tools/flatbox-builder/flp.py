"""An illustrative form of the Flying Laptop (University of Stuttgart's IRS, 2017): forge #174 (families).

PUBLISHED (Wikipedia's Flying Laptop, read 2026-12-22): a 110 kg German small satellite of the Stuttgart Small Satellite Program,
launched 14 July 2017 on Soyuz-2.1a to a 600 km sun-synchronous orbit, carrying the OSIRISv1 laser-communication experiment. GCAT
(J. McDowell, CC BY 4.0): 120 kg, 0.6 m by 0.6 m, 2.1 m span.
NO PICTURE: no picture of the craft from a source this project may use could be reached, so every part is ours: a box at GCAT's size,
cameras on the Earth face, one panel out each side to make GCAT's span. The card says it is a form.
"""
import flib
import smallform as sf
from flib import *  # noqa: F401,F403

FILE_ID = "flp"
SX, SY, SZ = 0.6, 0.6, 0.7


def build():
    m = Model("flp")
    sf.body(m, SX, SY, SZ, ("#C9CED4", "#B9BEC6"), seed=261, cell_faces="yY", cells=(4, 5), blanket_faces="xX")
    sf.earth_face(m, SX, SY, SZ, 0.07, 0.12, x=0.1)
    sf.sky_face(m, SX, SY, SZ, 0.18, tr=0.018)
    sf.wings(m, SX, SY, SZ, 0.63, 0.6, 1, (5, 5))
    return palette(m, sf.DARKS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
