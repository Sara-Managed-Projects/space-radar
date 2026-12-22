"""An illustrative form of EOS SAT-1 (EOS Data Analytics; Dragonfly Aerospace, 2023): forge #174 (families).

PUBLISHED: GCAT (J. McDowell, CC BY 4.0): 178 kg, built by Dragonfly Aerospace on its EOS-SAT bus, 0.5 m by 0.5 m by 0.5 m; launched
3 January 2023 on Transporter-6.
NO PICTURE: Wikimedia Commons holds only a picture of the Earth taken by the satellite, so every part is ours: a box at GCAT's size
with cells on its sides and the imager's barrel on the Earth face. The card says it is a form.
"""
import flib
import smallform as sf
from flib import *  # noqa: F401,F403

FILE_ID = "eossat1"
SX, SY, SZ = 0.5, 0.5, 0.5


def build():
    m = Model("eossat1")
    sf.body(m, SX, SY, SZ, ("#C9CED4", "#B9BEC6"), seed=321, cell_faces="xXyY", cells=(4, 4), blanket_faces="")
    sf.earth_face(m, SX, SY, SZ, 0.13, 0.22, x=0.04)
    sf.sky_face(m, SX, SY, SZ, 0.16, tr=0.016)
    return palette(m, sf.DARKS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
