"""An illustrative form of STSAT-3 (KARI with KAIST's SaTReC, 2013): forge #174 (families).

PUBLISHED: GCAT (J. McDowell, CC BY 4.0): 170 kg, built by Satrec Initiative on its STSat bus, 0.9 m long, 0.6 m across, 1.8 m span;
launched 21 November 2013.
NO PICTURE: no picture of the craft from a source this project may use was found, so every part is ours: a box at GCAT's size, an
instrument's barrel on the Earth face, one panel out each side to make GCAT's span. The card says it is a form.
"""
import flib
import smallform as sf
from flib import *  # noqa: F401,F403

FILE_ID = "stsat3"
SX, SY, SZ = 0.6, 0.6, 0.9


def build():
    m = Model("stsat3")
    sf.body(m, SX, SY, SZ, ("#C9A24A", "#E3C062", "#AE8833"), seed=241, cell_faces="", blanket_faces="xXyY")
    sf.earth_face(m, SX, SY, SZ, 0.13, 0.18)
    sf.sky_face(m, SX, SY, SZ, 0.18, tr=0.02)
    sf.wings(m, SX, SY, SZ, 0.48, 0.7, 1, (4, 6))
    return palette(m, sf.DARKS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
