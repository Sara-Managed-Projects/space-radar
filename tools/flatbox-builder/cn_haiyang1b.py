"""Haiyang-1B (CAST for the State Oceanic Administration, launched 2007-04-11): China's ocean-colour satellite on the small CAST968 bus,
carrying the ten-band ocean colour and temperature scanner COCTS and the four-band coastal zone imager CZI.

Metres, the app's axes: +Z the Earth face (the two imagers' apertures), the wings along X, the cells to +Y.

PUBLISHED: en.wikipedia.org Haiyang (satellite) (CC BY-SA 4.0): the first HY-1 craft on the CAST968 bus, HY-1A with two solar
arrays, HY-1A and 1B carrying COCTS and CZI; GCAT (J. McDowell, CC BY 4.0) S31113: SISE, CAST-968, 440 kg,
1.0 m long, 1.0 m across, 4.0 m span.
READ OFF PICTURES, LOOKED AT ONLY: a render credited to CAST (no longer cited: no open page carrying it was found, 2026-12-22): a near-cubic box in silver-white blanket
with dark instrument windows and a small sensor block on the Earth face, two wings of three blue panels a side with light frames and
hinges, held off the body on arms with red harness running to them.
OURS (not published): the body's 1.1 x 1.0 x 1.0 m, the panels' 0.8 x 0.9 m (the render's proportions give a span of about 6.8 m;
GCAT's 4.0 m is kept in the report as the cited value), every window's and sensor's size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_civil_kit import *  # noqa: F401,F403

FILE_ID = "haiyang-1b"
BX, BY, BZ = 1.1, 1.0, 1.0
RED = "#A8322B"


def build():
    m = Model(FILE_ID)
    zt = BZ / 2
    m.add("structure", "body", DARK, box(V(0, 0, 0), (BX - 0.06, BY - 0.06, BZ - 0.06)))
    blanket_box(m, "foil", V(0, 0, 0), (BX, BY, BZ), FOIL_SILVER, faces="xXyYzZ", seed=3, cut=0.16, crinkle=0.014, panels=(2, 2))
    # the Earth face: COCTS's scan window (a dark slot with a hood), CZI's two dark windows, a white sensor block, a small gold box
    m.add("cocts", "body", LIGHT, box(V(-0.2, 0.15, zt + 0.08), (0.45, 0.35, 0.16)))
    m.add("cocts-window", "body", APER, box(V(-0.2, 0.15, zt + 0.165), (0.3, 0.1, 0.01)))
    m.add("czi", "body", DARK, box(V(0.25, 0.2, zt + 0.06), (0.3, 0.3, 0.12)))
    m.add("czi-window", "body", APER, merge([box(V(0.25 + dx, 0.2, zt + 0.125), (0.09, 0.09, 0.01)) for dx in (-0.07, 0.07)]))
    m.add("sensor", "body", WHITE, box(V(0.0, -0.3, zt + 0.05), (0.2, 0.14, 0.1)))
    m.add("sensor-eye", "body", APER, frustum(V(0.0, -0.3, zt + 0.1), V(0.0, -0.3, zt + 0.14), 0.035, 0.045, 10, caps=False))
    m.add("gold-box", "foil", FOIL_GOLD[0], box(V(-0.3, -0.25, zt + 0.04), (0.18, 0.18, 0.08)))
    m.add("ant", "body", WHITE, merge([rod(V(x, -0.4, zt), V(x, -0.4, zt + 0.18), 0.01, 5) for x in (0.35, 0.42)]))
    # the far end: adapter, thrusters, the S-band patch
    adapter_ring(m, V(0, 0, -BZ / 2 - 0.01), (0, 0, -1), r=0.3, depth=0.06)
    thruster_cones(m, [V(sx * 0.45, sy * 0.4, -BZ / 2) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.025, length=0.06)
    m.add("cyan-dot", "body", "#4FB3C4", disc(V(0.15, -BY / 2 - 0.035, -0.35), (0, -1, 0), 0.04, 10))
    # THE WINGS: three panels a side on an arm, the red harness running out along the arm
    for s in (-1, 1):
        x0 = s * BX / 2
        array_wing(m, s, x0, 3, 0.8, 0.9, (6, 5), yoke=0.15, cell_col="#2C47A8", frame_col="#C9CDD2", back_col=DARK, line_col="#C9CDD2", z=0.0)
        m.add("red-harness", "body", RED, merge([rod(V(x0, 0.03, 0.1), V(x0 + s * 0.55, 0.03, k * 0.35), 0.008, 4) for k in (-1, 1)]))
    return palette(m, {(None, FOIL_SILVER[2]): FOIL_SILVER[0], (None, TAPE): GREY, (None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK,
                       (None, "#3A3F48"): DARK, (None, "#C9CDD2"): LIGHT, (None, NOZ): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
