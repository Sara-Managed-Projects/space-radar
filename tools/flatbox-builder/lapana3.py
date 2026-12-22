"""An illustrative form of LAPAN-A3 (Indonesia's LAPAN, 2016): forge #174 (families).

PUBLISHED: GCAT (J. McDowell, CC BY 4.0): 120 kg, built by LAPAN on the Tubsat design, 0.5 m by 0.5 m; launched 22 June 2016 on PSLV.
NO PICTURE: no picture of the craft from a source this project may use was found, so every part is ours: a box 0.5 m square and 0.4 m
deep (the depth is ours) with cells on its sides and a camera on the Earth face. The card says it is a form.
"""
import flib
import smallform as sf
from flib import *  # noqa: F401,F403

FILE_ID = "lapana3"
SX, SY, SZ = 0.5, 0.5, 0.4


def build():
    m = Model("lapana3")
    sf.body(m, SX, SY, SZ, ("#C9CED4", "#B9BEC6"), seed=251, cell_faces="xXyY", cells=(4, 3), blanket_faces="")
    sf.earth_face(m, SX, SY, SZ, 0.08, 0.1, x=0.08)
    sf.sky_face(m, SX, SY, SZ, 0.15, tr=0.015)
    return palette(m, sf.DARKS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
