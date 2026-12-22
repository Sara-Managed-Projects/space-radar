"""SI-300 (Satrec Initiative): DubaiSat-2 (MBRSC/EIAST, 2013) and Deimos-2 (Deimos Imaging, later GEOSAT-2, 2014), forge #174 (families).
Deimos-2 is built on the DubaiSat-2 platform with a larger battery (Wikipedia, Deimos-2), so the two share this file.

PUBLISHED (Wikipedia, DubaiSat-2 and Deimos-2, CC BY-SA 4.0, read 2026-12-22): SI-300 bus by Satrec Initiative; about 300 kg
(Deimos-2 about 310 kg); under 1.5 m across and under 2 m high (1,500 x 1,950 mm); four solar panels.
READ OFF A PICTURE: EIAST's CAD rendering of DubaiSat-2 on Wikimedia Commons (File:DubaiSat-2.jpg, CC BY-SA 3.0); see satreci.py.
OURS: the body's 0.72 m corner radius and 1.1 m height, the 1.5 x 0.62 m panels and their lean, the camera's 0.3 m radius.
"""
import flib
import satreci
from satreci import *  # noqa: F401,F403

FILE_ID = "si-300"
R, HB = 0.72, 1.1


def build():
    m = Model("si-300")
    satreci.body(m, R, HB)
    satreci.panels(m, R, HB, (0, 1, 3, 4), 1.5, 0.62, 50, (8, 4))
    satreci.camera(m, HB, 0.3, 0.62, 0.45, plate_r=0.5)
    flib.tracker_clear(m, (0.2, -0.3, -HB / 2 - 0.05), (0.3, -0.3, -1), up=(1, 0, 0), r=0.035)
    return satreci.finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
