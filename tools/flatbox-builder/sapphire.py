"""An illustrative form of Sapphire (Canada's Department of National Defence; MDA with SSTL, 2013): forge #174 (families).

PUBLISHED (Wikipedia's Sapphire (satellite), read 2026-12-22): a Canadian space-surveillance satellite launched in 2013, commissioned
and integrated by MDA on SSTL's SSTL-150 bus, with an optical payload by COM DEV. GCAT (J. McDowell, CC BY 4.0): 148 kg, SSTL-150,
0.5 m by 0.5 m by 0.5 m.
NO PICTURE: no picture of the craft from a source this project may use was found, so every part is ours: a box at GCAT's size with cells
on its sides and the telescope's barrel on one face (for a satellite that watches other satellites, that face is not the Earth's; +Z is
only how the app shows it). The card says it is a form.
"""
import flib
import smallform as sf
from flib import *  # noqa: F401,F403

FILE_ID = "sapphire"
SX, SY, SZ = 0.5, 0.5, 0.5


def build():
    m = Model("sapphire")
    sf.body(m, SX, SY, SZ, ("#C9CED4", "#B9BEC6"), seed=231, cell_faces="xXyY", cells=(4, 4), blanket_faces="")
    sf.earth_face(m, SX, SY, SZ, 0.11, 0.2, x=0.05)
    sf.sky_face(m, SX, SY, SZ, 0.16, tr=0.016)
    return palette(m, sf.DARKS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
