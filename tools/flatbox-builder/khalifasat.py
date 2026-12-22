"""KhalifaSat (MBRSC, 2018), the first satellite built in the UAE: forge #174 (families).

PUBLISHED (MBRSC, mbrsc.ae/satellites, read 2026-12-22): 330 kg, 1.5 m x 2 m, 0.7 m panchromatic and 2.98 m multispectral imaging.
READ OFF A PICTURE, LOOKED AT ONLY (MBRSC's rendition on mbrsc.ae; not free, in no file): a six-sided body in gold-brown panels; four
panels of blue cells (each two sections) spread almost flat round the sky end like a cross; a large round plate on the sky face; the
camera at the Earth end with a slanted sun shade.
OURS: the body's 0.72 m corner radius and 1.15 m height, the 1.2 x 0.8 m panels, the camera's sizes. Shared parts: satreci.py.
"""
import math
import flib
import satreci
from satreci import *  # noqa: F401,F403

FILE_ID = "khalifasat"
R, HB = 0.72, 1.15
BRONZE = "#A88B5A"


def build():
    m = Model("khalifasat")
    satreci.body_blanket(m, R, HB, flib.FOIL_GOLD, seed=70, end_col="#B8913E", panels=(1, 2), cut=0.22, crinkle=0.03)
    satreci.panels(m, R, HB, (0, 1, 3, 4), 1.2, 0.8, 80, (7, 5), cell_col="#3B44C8", line_col="#A9B4D8")
    m.add("sky-plate", "body", "#9AA1AB", frustum((0, 0, -HB / 2 - 0.04), (0, 0, -HB / 2 - 0.09), 0.5, 0.5, 28, caps=False))
    m.add("sky-plate", "body", "#9AA1AB", disc((0, 0, -HB / 2 - 0.09), (0, 0, -1), 0.5, 28, r_in=0.16))
    m.add("sky-plate-hub", "body", DARK, disc((0, 0, -HB / 2 - 0.09), (0, 0, -1), 0.16, 20))
    satreci.camera(m, HB, 0.32, 0.55, 0.45)
    satreci.details(m, R, HB, sun_faces=(2, 5))
    # the sun shade round the camera's mouth (slanted on the picture; drawn square here)
    z1 = HB / 2 + 0.06 + 0.55
    m.add("shade", "body", "#C3C8CE", frustum((0, 0, z1 - 0.1), (0, 0, z1 + 0.2), 0.4, 0.44, 24, caps=False))
    m.add("shade", "body", "#C3C8CE", disc((0, 0, z1 - 0.1), (0, 0, -1), 0.4, 24, r_in=0.33))
    return satreci.finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
