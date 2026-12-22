"""An illustrative form of ESEO (ESA's European Student Earth Orbiter, SITAEL, 2018): forge #174 (families).

PUBLISHED: GCAT (J. McDowell, CC BY 4.0): ESTEC with OHB Italia, 120 kg, 0.7 m by 0.6 m by 0.6 m, no wings; launched 3 December 2018.
NO PICTURE: ESA's pages, where its pictures are, could not be reached, so every part is ours: a box at GCAT's size with cells on its
four sides, a small camera on the Earth face and the antennas the student payloads need. The card says it is a form.
"""
import flib
import smallform as sf
from flib import *  # noqa: F401,F403

FILE_ID = "eseo"
SX, SY, SZ = 0.6, 0.6, 0.7


def build():
    m = Model("eseo")
    sf.body(m, SX, SY, SZ, ("#C9CED4", "#B9BEC6"), seed=181, cell_faces="xXyY", cells=(4, 5), blanket_faces="")
    sf.earth_face(m, SX, SY, SZ, 0.06, 0.08, x=0.1)
    sf.sky_face(m, SX, SY, SZ, 0.18, tr=0.016)
    m.add("whips", "body", "#B9BEC6", merge([rod((sx * SX / 2, sy * SY / 2, -SZ / 2), (sx * (SX / 2 + 0.12), sy * (SY / 2 + 0.12), -SZ / 2 - 0.12), 0.005, 4) for sx in (-1, 1) for sy in (-1, 1)]))
    return palette(m, sf.DARKS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
