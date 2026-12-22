"""An illustrative form of FORMOSAT-7R / TRITON (Taiwan's TASA, 2023), a GNSS-reflectometry satellite: forge #174 (families).

PUBLISHED: GCAT (J. McDowell, CC BY 4.0): 241 kg, TASA's TRITON bus, 1.3 m long, 1.0 m across, 3.5 m span; launched October 2023.
NO PICTURE: no picture of the craft from a source this project may use was found, so every part is ours: a gold-blanket box at GCAT's
size, a flat reflectometry antenna on the Earth face, one panel out each side to make GCAT's span. The card says it is a form.
"""
import flib
import smallform as sf
from flib import *  # noqa: F401,F403

FILE_ID = "formosat7r"
SX, SY, SZ = 1.0, 0.9, 1.3


def build():
    m = Model("formosat7r")
    sf.body(m, SX, SY, SZ, ("#C9A24A", "#E3C062", "#AE8833", "#D6B255"), seed=271, cell_faces="", blanket_faces="xXyY")
    sf.earth_face(m, SX, SY, SZ, 0.08, 0.06, x=0.3)
    # the reflectometry antenna: a flat white panel on short posts on the Earth face
    z = SZ / 2 + 0.012
    m.add("gnssr-posts", "body", "#8E959F", merge([rod((x, y, z), (x, y, z + 0.06), 0.012, 5) for x in (-0.35, 0.05) for y in (-0.2, 0.2)]))
    m.add("gnssr", "body", "#EDEDE9", box((-0.15, 0, z + 0.075), (0.55, 0.5, 0.03), faces="xXyYzZ"))
    sf.sky_face(m, SX, SY, SZ, 0.25)
    sf.wings(m, SX, SY, SZ, 1.13, 1.0, 1, (7, 7))
    return palette(m, sf.DARKS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
