"""Haiyang-2C, 2D and 2E (CAST / DFH Satellite for NSOAS, launched 2020, 2021 and 2026): the second batch of HY-2, 'modified versions of
the earlier HY 2A and 2B spacecraft' that 'omit the microwave radiometer imager and feature two solar arrays' (Gunter's Space Page),
with the dual-frequency altimeter, the scatterometer, the calibration radiometer, DORIS and the laser retroreflector.

Metres, the app's axes: +Z the Earth face (the altimeter's dish and the scatterometer), the wings along X, the cells to +Y.

PUBLISHED: Gunter's Space Page 'HY 2C, ..., 2G' (the quote above; 1575 kg for 2C; HY-2E launched 2026-07-01 as part of the same
batch); eoPortal 'HY-2A' (the CAST968 platform; the altimeter's antenna 1.4 m; HY-2E to 2H planned in the 99.3 degree Sun-synchronous
orbit, which is why HY-2E flies at 99.3 degrees while 2C and 2D fly at 66); GCAT (J. McDowell, CC BY 4.0) S46469, S48621, S69737:
SISE, CAST-968?, 1500 kg.
READ OFF PICTURES, LOOKED AT ONLY: CAST's render of HY-2D on Gunter's Space Page: the box in yellow-gold blanket with a stepped recess,
the scatterometer's round white dish high on a short pedestal, the white altimeter dish lower down, a small dish to the side, TWO
wings of two grey panels with dark cell patches on short arms; the 1:3 model of the HY-2 craft (Wikimedia Commons) for the shared
body, cylinder and dishes.
OURS (not published): as for haiyang-2a (cn_haiyang2a.py, the shared body), and the wings' two panels of 1.5 x 1.8 m a side.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_civil_kit import *  # noqa: F401,F403
from cn_haiyang2a import hy2, folds, BX

FILE_ID = "haiyang-2c"
PANEL = "#5B6680"


def build():
    m = Model(FILE_ID)
    hy2(m, second_batch=True)
    # the stepped recess across the Earth face's middle (the render): a darker gold step
    m.add("step", "foil", FOIL_GOLD[1], box(V(0.0, 0.15, 0.82), (BX - 0.1, 0.3, 0.06)))
    for s in (-1, 1):
        array_wing(m, s, s * BX / 2, 2, 1.5, 1.8, (8, 7), yoke=0.45, cell_col=PANEL, frame_col="#3A3F48", back_col=DARK, line_col="#9AA3B2", z=0.0)
        # the dark cell patches on the grey panels (the render): two squares a panel
        xs = s * (BX / 2 + 0.22 + 0.45)
        pts = []
        for i in range(2):
            xc = xs + s * (1.5 / 2 + i * 1.55)
            for dz in (-0.45, 0.45):
                pts.append(box(V(xc, 0.025, dz), (0.42, 0.01, 0.42)))
        m.add("cell-patch", "solar-panel", CELL, merge(pts))
    return palette(m, folds())


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
