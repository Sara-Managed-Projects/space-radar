"""An illustrative form of PakTES-1A (SUPARCO, 2018): forge #174 (families).

PUBLISHED (Wikipedia's Pakistan Technology Evaluation Satellite, read 2026-12-22): an Earth-observation satellite of about 285 to 300 kg
from SUPARCO, launched 9 July 2018 on Long March 2C to 610 km. GCAT (J. McDowell, CC BY 4.0): 285 kg, 1.5 m long, 1.9 m across,
4.0 m span.
NO PICTURE: no picture of the craft from a source this project may use could be reached, so every part is ours: a gold-blanket box at
GCAT's size, an imager's barrel on the Earth face, a wing of one panel out each side to make GCAT's span. The card says it is a form.
"""
import flib
import smallform as sf
from flib import *  # noqa: F401,F403

FILE_ID = "paktes1a"
SX, SY, SZ = 1.3, 1.3, 1.5


def build():
    m = Model("paktes1a")
    sf.body(m, SX, SY, SZ, ("#C9A24A", "#E3C062", "#AE8833", "#D6B255"), seed=161, cell_faces="", blanket_faces="xXyY")
    sf.earth_face(m, SX, SY, SZ, 0.26, 0.32)
    sf.sky_face(m, SX, SY, SZ, 0.3)
    sf.wings(m, SX, SY, SZ, 1.18, 1.1, 1, (8, 7))
    flib.harness(m, [(0.4, -SY / 2 - 0.03, -0.5), (0.4, -SY / 2 - 0.03, 0.5), (0.1, -SY / 2 - 0.03, 0.6)], r=0.012, clips="#5A5F68")
    return palette(m, sf.DARKS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
