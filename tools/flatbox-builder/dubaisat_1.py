"""DubaiSat-1 (MBRSC/EIAST, Satrec Initiative's SI-200 bus, 2009): forge #174 (families).

PUBLISHED (Wikipedia, DubaiSat-1, CC BY-SA 4.0, read 2026-12-22): SI-200 bus by Satrec Initiative, 190 kg, a six-sided body
1,200 x 1,200 mm, three deployable solar panels, the DMAC camera.
READ OFF A PICTURE: MBRSC's CAD rendering on Wikimedia Commons (File:DubaiSat-1.jpg, CC BY-SA 3.0); see satreci.py. Three panels on
alternate faces, a short dark camera barrel, thruster cones at the Earth end.
OURS: the 0.6 m corner radius from the published 1.2 m, the body's 0.9 m height, the 1.1 x 0.48 m panels, the camera's 0.22 m radius.
"""
import math
import flib
import satreci
from satreci import *  # noqa: F401,F403

FILE_ID = "dubaisat-1"
R, HB = 0.6, 0.9


def build():
    m = Model("dubaisat-1")
    satreci.body(m, R, HB)
    satreci.panels(m, R, HB, (0, 2, 4), 1.1, 0.48, 50, (6, 3))
    satreci.camera(m, HB, 0.22, 0.35, 0.36)
    m.add("thrusters", "foil", satreci.GOLD, merge([frustum((0.45 * math.cos(t), 0.45 * math.sin(t), HB / 2 + 0.02), (0.45 * math.cos(t), 0.45 * math.sin(t), HB / 2 + 0.12), 0.02, 0.05, 10, caps=False)
                                                  for t in (1.2, 3.3)]))
    flib.tracker_clear(m, (0.2, -0.25, -HB / 2 - 0.05), (0.3, -0.3, -1), up=(1, 0, 0), r=0.03)
    return satreci.finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
