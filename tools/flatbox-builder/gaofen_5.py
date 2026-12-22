"""a Gaofen environment satellite: the two Gaofen-5 hyperspectral and atmosphere satellites (GAOFEN-5 01 and 02); forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), wings along X with their cells on +Y.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Gao Fen 5 and 5-02, SAST, SAST-5000B bus, 2 700 kg, 2.0 m long, 2.0 m across, 8.0 m span, a box and three panels. Wikipedia ('Gaofen', CC BY-SA 4.0): six payloads, among them a hyperspectral imager and a polarisation camera.
NO PICTURE: no open picture of this craft was found, and none on reachable operator or maker pages; this is OUR OWN ILLUSTRATIVE
FORM of a craft of that class (tools/flatbox-builder/cn_smallsat.py), and the card names it as a kind, not this exact craft.
OURS: every part, size and colour inside the published figures.
"""
import flib
import cn_smallsat
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-5"


def build():
    m = Model("gaofen-5")
    cn_smallsat.eo_imager(m, 1.8, 1.7, 1.4, barrel_r=0.36, barrel_len=0.5, wings=3, plen=0.95, pw=1.1, seed=105)
    # the other instruments of six: boxes with apertures on the Earth face
    cn_smallsat.small_cams(m, 0.7, [(-0.6, -0.5), (0.6, -0.5), (-0.6, 0.5), (0.6, 0.5)], r=0.12, L=0.22, tilt=0.15, label='instruments')
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
