"""BlackSky Global, the first and second generation (Spaceflight Industries' bus, built by LeoStella from 2019): BlackSky Global-2 to
-19 in the catalogue.

Metres, the app's axes: the telescope's aperture on the Earth end (+Z), the body's 1.0 m along Z, the stowed cell panel on the +Y
flank with its cells toward +Y.

PUBLISHED: McDowell's GCAT (CC BY 4.0) for BlackSky Global 1 onward: maker LeoStella, bus 'BSky', 55 kg (50 kg dry), length 1.0 m
(flagged uncertain), diameter 0.5 m, span 1.0 m, shape 'Box'. Spaceflight Now (2019-08-19, facts): Global-4 weighed 56 kg.
READ OFF A PICTURE, LOOKED AT ONLY (Rocket Lab's in-orbit picture of BlackSky Global-4 leaving the Electron, as Spaceflight Now prints
it; all rights reserved, nothing of it is in the file; redrawn 23 Dec 2026 to follow it instead of pictures on a site whose terms
forbid reuse): a box in crinkled silver foil; one end an open triangular isogrid frame in pale metal round a raised ring and a dark
round opening at its middle; a flat panel along one flank; small fittings on the edges.
OURS (not published): the 0.5 x 0.5 x 1.0 m box (GCAT's numbers), the isogrid's pitch, the ring's 0.16 m radius and the barrel behind
it, the panel's cells (the picture shows its back), the antennas and the tracker. The picture shows the craft stowed: no wing is
drawn deployed, because none is shown.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "blacksky-gen2"
BX, BY, BZ = 0.5, 0.5, 1.0
PALE = "#D2D4CF"
DARK = "#1C1F24"
GREY = "#8E959F"
CELL = "#1F2A4E"
LINE = "#5B6889"
WHITE = "#E6E7E6"


def build():
    m = Model(FILE_ID)
    blanket_box(m, "body", (0, 0, 0), (BX, BY, BZ), FOIL_SILVER, faces="xXyz", seed=8, crinkle=0.008, panels=(1, 2))
    # the +Y flank: the stowed panel's cells cut from the flank's own plane, a dark border
    frame, cells = inlay(V(0, BY / 2 + 0.01, 0), (0, 0, 1), (1, 0, 0), -BZ / 2, BZ / 2, -BX / 2, BX / 2,
                         [cell_rects(-BZ / 2 + 0.04, BZ / 2 - 0.04, -BX / 2 + 0.035, BX / 2 - 0.035, 12, 6, 0.008)])
    m.add("panel-frame", "body", DARK, frame)
    m.add("solar-panel", "solar-panel", CELL, cells)
    m.add("hinges", "body", GREY, merge([box((BX / 2 - 0.01, BY / 2 + 0.03, z), (0.03, 0.04, 0.06)) for z in (-0.3, 0.3)]))
    # the Earth end: a dark plate cut round the aperture, an isogrid frame of pale ribs over it, the raised ring and the dark opening
    z = BZ / 2 + 0.01
    m.add("end-plate", "body", DARK, xf(square_ring(0.25, 0.165, 24), None, (0, 0, z)))
    isogrid(m, "isogrid", (0, 0, z), (1, 0, 0), (0, 1, 0), BX, BY, 4, 4, rib=0.014, height=0.025, colour=PALE)
    m.add("ring", "body", PALE, frustum((0, 0, z), (0, 0, z + 0.06), 0.18, 0.17, 28, caps=False))
    m.add("ring-lip", "body", PALE, disc((0, 0, z + 0.06), (0, 0, 1), 0.17, 28, r_in=0.13))
    m.add("barrel", "body", DARK, frustum((0, 0, z + 0.06), (0, 0, z - 0.25), 0.13, 0.13, 24, caps=False))
    m.add("mirror", "mirror", "#1A2230", disc((0, 0, z - 0.24), (0, 0, 1), 0.12, 24))
    m.add("spider", "body", GREY, merge([rod((0.12 * math.cos(a), 0.12 * math.sin(a), z - 0.02), (0, 0, z - 0.02), 0.004, 4) for a in (0.0, 2.09, 4.19)]))
    m.add("secondary", "body", GREY, frustum((0, 0, z - 0.06), (0, 0, z + 0.0), 0.035, 0.03, 12))
    # the sky end: a star tracker, an S-band patch, a GPS patch; fittings on the long edges
    zt = -BZ / 2 - 0.01
    tracker(m, (0.12, -0.12, zt), (0.2, -0.2, -1), up=(1, 0, 0), r=0.03)
    m.add("patches", "body", WHITE, merge([box((-0.12, 0.12, zt - 0.01), (0.1, 0.1, 0.02)), box((-0.12, -0.12, zt - 0.01), (0.07, 0.07, 0.02))]))
    m.add("fittings", "body", GREY, merge([box((sx * (BX / 2 + 0.012), -BY / 2 - 0.012, z0), (0.03, 0.03, 0.05)) for sx in (-1, 1) for z0 in (-0.35, 0.0, 0.35)]))
    m.add("x-band", "body", WHITE, frustum((0.0, -BY / 2 - 0.01, 0.3), (0.0, -BY / 2 - 0.07, 0.3), 0.05, 0.07, 14))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, TAPE): GREY})


def square_ring(half, r, seg):
    """The square [-half, half]^2 (facing +Z, at z = 0) with a round hole of radius r."""
    P, F = [], []
    for i in range(seg):
        for a in (2 * math.pi * i / seg, 2 * math.pi * (i + 1) / seg):
            d = V(math.cos(a), math.sin(a), 0)
            P += [d * r, d * (half / max(abs(d[0]), abs(d[1])))]
        k = 4 * i
        F += [[k, k + 3, k + 2], [k, k + 1, k + 3]]
    return np.array(P), np.array(F, dtype=np.int64)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
