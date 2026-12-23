"""Haiyang-1C and Haiyang-1D (DFH Satellite of CAST for the Ministry of Natural Resources, launched 2018 and 2020): China's ocean-colour
pair (GCAT: the CAST-968 bus; Wikipedia: HY-1D on the CAST2000 bus), with COCTS, the 50 m coastal zone imager CZI, the ultraviolet imager UVI, the calibration spectrometer SCS
and an AIS ship-tracking receiver.

Metres, the app's axes: +Z the Earth face, the wings along X, the cells to +Y.

PUBLISHED: en.wikipedia.org Haiyang (satellite) (CC BY-SA 4.0): the five instruments of both, HY-1D on the CAST2000 bus; GCAT
(J. McDowell, CC BY 4.0) S43609, S45721: DFHZ, CAST-968, 442 kg, 1.4 m long, 1.0 m across, 7.5 m span.
READ OFF PICTURES, LOOKED AT ONLY: a render credited to CAST (no longer cited: no open page carrying it was found, 2026-12-22): a box wrapped in bright yellow-gold blanket,
dark slot windows across the Earth face and a white square window, gold thruster bells on brackets at the lower corners, one wing of
three dark panels with white bus lines out of one side and a second wing out of the other.
OURS (not published): the body's 1.2 x 1.0 x 1.4 m (the GCAT 1.4 m as its height), the panels' 0.9 x 0.95 m (three a wing, to the
cited 7.5 m span), every window's, antenna's and thruster's size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_civil_kit import *  # noqa: F401,F403

FILE_ID = "haiyang-1c"
BX, BY, BZ = 1.2, 1.0, 1.4
YELLOW = ("#D9B23A", "#CFA632", "#E2BE48")


def build():
    m = Model(FILE_ID)
    zt = BZ / 2
    m.add("structure", "body", DARK, box(V(0, 0, 0), (BX - 0.06, BY - 0.06, BZ - 0.06)))
    blanket_box(m, "foil", V(0, 0, 0), (BX, BY, BZ), YELLOW, faces="xXyYzZ", seed=5, cut=0.15, crinkle=0.02, panels=(2, 2))
    # the Earth face: dark slot windows (COCTS, CZI, UVI) and the white square window (SCS), an AIS stub
    m.add("slot", "body", APER, merge([box(V(x, y, zt + 0.03), (w, 0.07, 0.02)) for (x, y, w) in ((-0.2, 0.3, 0.45), (0.15, 0.05, 0.5), (-0.1, -0.2, 0.35), (0.25, -0.35, 0.3))]))
    m.add("slot-hood", "foil", YELLOW[1], merge([box(V(x, y + 0.06, zt + 0.06), (w, 0.03, 0.08)) for (x, y, w) in ((-0.2, 0.3, 0.45), (0.15, 0.05, 0.5))]))
    m.add("scs-window", "body", WHITE, box(V(-0.3, 0.0, zt + 0.03), (0.22, 0.22, 0.02)))
    m.add("scs-frame", "body", DARK, box(V(-0.3, 0.0, zt + 0.02), (0.26, 0.26, 0.015)))
    m.add("ais", "body", WHITE, rod(V(0.45, 0.4, zt), V(0.45, 0.4, zt + 0.35), 0.012, 5))
    # side windows on +Y (the render's dark bars on the near face)
    m.add("side-slot", "body", APER, merge([box(V(x, BY / 2 + 0.02, z), (w, 0.02, 0.06)) for (x, z, w) in ((-0.1, 0.35, 0.5), (0.1, 0.0, 0.4), (-0.15, -0.3, 0.45))]))
    m.add("side-window", "body", WHITE, box(V(-0.25, BY / 2 + 0.02, 0.15), (0.25, 0.02, 0.2)))
    # the lower corners: gold thruster bells on brackets, the adapter
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 + 0.06), sy * (BY / 2 - 0.15), -BZ / 2 + 0.05)
            m.add("thr-bracket", "body", GREY, box(V(sx * (BX / 2 + 0.03), sy * (BY / 2 - 0.15), -BZ / 2 + 0.05), (0.08, 0.05, 0.05)))
            m.add("thruster", "foil", YELLOW[2], frustum(p, p + V(0, 0, -0.12), 0.02, 0.05, 10, caps=False))
    adapter_ring(m, V(0, 0, -BZ / 2 - 0.01), (0, 0, -1), r=0.33, depth=0.06)
    tracker(m, V(0.35, -BY / 2 - 0.02, 0.4), (0.2, -1, 0.6), up=(0, 0, 1))
    m.add("whip", "body", LIGHT, rod(V(-0.4, -0.3, -BZ / 2), V(-0.4, -0.3, -BZ / 2 - 0.4), 0.01, 5))
    # THE WINGS: three dark panels a side with white bus lines, cells to +Y
    for s in (-1, 1):
        array_wing(m, s, s * BX / 2, 3, 0.9, 0.95, (6, 6), yoke=0.12, cell_col="#1C2233", frame_col="#2A2D33", back_col=DARK, line_col="#E6E8E6", z=0.1)
    return palette(m, {(None, YELLOW[2]): YELLOW[0], (None, TAPE): GREY, (None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK,
                       (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, ("mirror", "#1A2230"): APER, (None, NOZ): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
