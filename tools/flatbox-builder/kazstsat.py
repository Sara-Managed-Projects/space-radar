"""An illustrative form of KazSTSat (SSTL with Ghalam, 2018): forge #174 (families).

PUBLISHED (SSTL's KazSTSAT page, read 2026-12-22): a small Earth-observation satellite of 105 kg built by SSTL with JV Ghalam LLP,
18.7 m resolution over a 275 km swath, with experimental units on board; launched 3 December 2018. GCAT (J. McDowell, CC BY 4.0):
110 kg, SSTL-X50 bus, 0.5 m by 0.5 m by 0.5 m, no wings.
NO PICTURE: SSTL's page shows none of the craft, so every part is ours: a box at GCAT's 0.5 m with cells on its four sides and the
imager on the Earth face. The card says it is a form.
"""
import flib
import smallform as sf
from flib import *  # noqa: F401,F403

FILE_ID = "kazstsat"
SX, SY, SZ = 0.5, 0.5, 0.5


def build():
    m = Model("kazstsat")
    sf.body(m, SX, SY, SZ, ("#C9CED4", "#B9BEC6"), seed=171, cell_faces="xXyY", cells=(4, 4), blanket_faces="")
    sf.earth_face(m, SX, SY, SZ, 0.1, 0.12, x=0.06)
    sf.sky_face(m, SX, SY, SZ, 0.16, tr=0.016)
    return palette(m, sf.DARKS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
